from fastapi import APIRouter
from slqalchemy import create_engine, text

from config import db_connection

router_insert = APIRouter()

@router_insert.post("/insert_user")
async def insert_user():
    try:
        sql_query = text('''
            INSERT INTO users (name, posts, location)
            VALUES ('John Doe', 12, 'Warszawa')
            ''')


        with db_connection.connect() as connection:
            result = connection.execute(sql_query)
            connection.commit()
            print(result)

    except Exception as e:
        result {"error": str(e)}