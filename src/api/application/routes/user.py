from fastapi import APIRouter, Depends
from application.database import get_db

router = APIRouter(
    prefix="/user",
    tags=["User"]
)
