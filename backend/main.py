from database_manager import DBManger

db = DBManger()

sql_context ="""
select 
    *
from 
    public.music_location
"""

ret = db.execute_sql(sql_context)
print(ret)