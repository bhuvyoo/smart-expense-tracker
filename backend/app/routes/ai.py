from fastapi import APIRouter
from backend.app.database import SessionLocal
from backend.app.models import Expense

router = APIRouter()

@router.get("/predict/{user_id}")
def predict(user_id: int):
    db = SessionLocal()
    expenses = db.query(Expense).filter(Expense.user_id == user_id).all()

    total = sum(e.amount for e in expenses)
    avg = total / len(expenses) if expenses else 0

    prediction = int(avg * 30)

    db.close()

    return {
        "prediction": prediction,
        "total": total
    }