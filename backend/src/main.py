from pydantic import BaseModel, Field
from database_manager import DBManger
from uuid import UUID, uuid4

import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

db = DBManger()
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MusicItem(BaseModel):
    id: UUID
    name_of_song: str
    artist: str

class MusicItemCreate(BaseModel):
    name_of_song: str
    artist: str

class IdHolder(BaseModel):
    id: UUID

@app.post("/music", response_model=MusicItem)
async def create_music_item(item: MusicItemCreate):
    command = f'insert into music_location values (uuid_generate_v4(), \'{item.name_of_song}\', \'{item.artist}\') returning id;'
    
    ans = db.execute_sql(command).get_return()
    db.commit()

    new_todo = MusicItem(
        name_of_song=item.name_of_song, 
        artist=item.artist,
        id=ans[0][0]
    )
    
    return new_todo

@app.delete("/music")
async def delete_music_item(item: IdHolder):

    command = f'delete from music_location where id = \'{item.id}\';'
    
    db.execute_sql(command).commit()
    
    return

@app.get("/music", response_model=list[MusicItem])
async def read_music():
    command = f'select * from music_location;'

    ans = db.execute_sql(command).get_return()
    db.commit()

    ret = [MusicItem(id=item[0], name_of_song=item[1], artist=item[2]) for item in ans]

    return ret


# @app.delete("/todos/{todo_id}")
# async def delete_todo(todo_id: UUID):
#     delete_result = await todos.delete_one({"_id": todo_id})
#     if delete_result.deleted_count == 0:
#         raise HTTPException(status_code=404, detail="Todo not found")
#     return {"message": "Todo deleted successfully"}

if __name__ == "__main__":
    uvicorn.run(app, host="localhost", port=8000)
