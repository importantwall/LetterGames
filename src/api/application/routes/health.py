from fastapi import APIRouter, Depends
from application.database import get_db

router = APIRouter(
    prefix="/health",
    tags=["Health"]
)

@router.get("/database")
def CheckHealth(connection = Depends(get_db)):
    cursor = connection.cursor()

    try:
        cursor.execute("SELECT DB_NAME()")
        result = cursor.fetchone()

        return {
            "status": "ok",
            "database": "connected to " + result[0]
        }

    finally:
        cursor.close()