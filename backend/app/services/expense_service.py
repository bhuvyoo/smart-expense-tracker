from backend.app.database import SessionLocal
from backend.app.models import Expense, CategoryMap


# ======================
# AUTO CATEGORY DETECTION
# ======================
def detect_category(title, db):
    maps = db.query(CategoryMap).all()

    for m in maps:
        if m.keyword.lower() in title.lower():
            return m.category

    return "Others"


# ======================
# ADD EXPENSE
# ======================
def add_expense_service(amount, category, date, title):
    db = SessionLocal()

    # Auto detect if empty
    if not category or category == "":
        category = detect_category(title, db)

    new_expense = Expense(
        title=title,
        amount=amount,
        category=category,
        date=date
    )

    db.add(new_expense)

    # Pattern learning
    db.add(CategoryMap(keyword=title, category=category))

    db.commit()
    db.close()

    return {"message": "Expense added successfully"}


# ======================
# GET EXPENSES
# ======================
def get_expenses_service():
    db = SessionLocal()
    expenses = db.query(Expense).all()
    db.close()

    return [
        {
            "id": e.id,
            "title": e.title,
            "amount": e.amount,
            "category": e.category,
            "date": e.date
        }
        for e in expenses
    ]


# ======================
# DELETE
# ======================
def delete_expense_service(expense_id):
    db = SessionLocal()
    expense = db.query(Expense).filter(Expense.id == expense_id).first()

    if expense:
        db.delete(expense)
        db.commit()

    db.close()
    return {"message": "Deleted"}