from fastapi import APIRouter
from sqlalchemy import text
from pydantic import BaseModel
from app.routes.config import db_connection

router_insert = APIRouter()

class UserData(BaseModel):
    name: str
    posts: int
    location: str

@router_insert.post("/insert_user")
def insert_user(user: UserData):
    params = user.model_dump()

    sql_query = text("""
        INSERT INTO public.users (name, posts, location)
        VALUES (:name, :posts, :location)
    """)

    with db_connection.begin() as connection:
        connection.execute(sql_query, params)

    return {"message": "OK"}
