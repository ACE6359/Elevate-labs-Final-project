import os
from sqlalchemy import create_engine, MetaData, Table, Column, String, JSON
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./reviews.db")
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
metadata = MetaData()

# Table definition
reviews = Table(
    "reviews", metadata,
    Column("id", String, primary_key=True),
    Column("filename", String),
    Column("language", String),
    Column("analysis", JSON)
)

metadata.create_all(engine)

def save_review(payload: dict):
    """Insert review into database"""
    with engine.connect() as conn:
        conn.execute(reviews.insert().values(
            id=payload.get("id"),
            filename=payload.get("filename"),
            language=payload.get("language"),
            analysis=payload.get("analysis")
        ))
    return payload.get("id")
