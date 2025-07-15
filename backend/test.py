from uuid import UUID, uuid4
from pydantic import BaseModel, Field

from src.database_manager import DBManger

db = DBManger()
class MusicItem(BaseModel):
    id: UUID = Field(default_factory=uuid4, alias="_id")
    name_of_song: str
    artist: str

ms = MusicItem(name_of_song="Hi", artist="Pain")

# command = f'insert into music_location values (\'{ms.id}\', \'{ms.name_of_song}\', \'{ms.artist}\');'
command = 'select * from music_location;'
db.execute_sql(command)
rows = db.cursor.fetchall()
for r in rows:
    print(f"{r}")

db.connection.commit()
