from fastapi import APIRouter, Body
from backend.app.database import SessionLocal
from backend.app.models import Expense

router = APIRouter()

@router.post("/add-expense")
def add_expense(data: dict = Body(...)):
    db = SessionLocal()

    e = Expense(
        user_id=data["user_id"],
        title=data["title"],
        amount=data["amount"],
        category=data["category"],
        date=data["date"]
    )

    db.add(e)
    db.commit()
    db.close()

    return {"msg": "Added"}

@router.get("/get-expenses/{user_id}")
def get_expenses(user_id: int):
    db = SessionLocal()
    data = db.query(Expense).filter(Expense.user_id == user_id).all()
    db.close()
    return data

@router.delete("/delete-expense/{id}")
def delete_expense(id: int):
    db = SessionLocal()
    e = db.query(Expense).filter(Expense.id == id).first()
    if e:
        db.delete(e)
        db.commit()
    db.close()
    return {"msg": "Deleted"}