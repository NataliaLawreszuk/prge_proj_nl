import os
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

db_name = os.getenv("POSTGRES_DB")
db_user = os.getenv("POSTGRES_USER")
db_password = os.getenv("POSTGRES_PASSWORD")

db_connection = create_engine(
    URL.create(
        "postgresql+psycopg2",
        username=os.getenv("POSTGRES_USER"),
        password=os.getenv("POSTGRES_PASSWORD"),
        host="postgis",
        port=5432,
        database=os.getenv("POSTGRES_DB"),
    )
)