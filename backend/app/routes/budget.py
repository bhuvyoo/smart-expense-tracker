from fastapi import APIRouter, Body
from backend.app.database import SessionLocal
from backend.app.models import Budget

router = APIRouter()

@router.post("/set-budget")
def set_budget(data: dict = Body(...)):
    db = SessionLocal()

    b = Budget(
        user_id=data["user_id"],
        month=data["month"],
        amount=data["amount"]
    )

    db.add(b)
    db.commit()
    db.close()

    return {"msg": "Budget saved"}

@router.get("/get-budget/{user_id}/{month}")
def get_budget(user_id: int, month: str):
    db = SessionLocal()

    b = db.query(Budget).filter(
        Budget.user_id == user_id,
        Budget.month == month
    ).first()

    db.close()

    if b:
        return {"amount": b.amount}
    return {"amount": 0}