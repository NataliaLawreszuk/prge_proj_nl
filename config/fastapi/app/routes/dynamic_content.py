from fastapi import APIRouter
from sqlalchemy import text
from app.routes.config import db_connection

router_get_users_from_database = APIRouter()

@router_get_users_from_database.get("/users_db")
def get_users():
    with db_connection.connect() as connection:
        result = connection.execute(
            text("SELECT * FROM public.users")
        )
        return [dict(row._mapping) for row in result]
