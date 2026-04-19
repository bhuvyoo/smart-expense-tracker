from sqlalchemy import Column, Integer, String, ForeignKey
from backend.app.database import Base

# USER
class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    name = Column(String)
    email = Column(String, unique=True)
    password = Column(String)

# EXPENSE
class Expense(Base):
    __tablename__ = "expenses"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)
    amount = Column(Integer)
    category = Column(String)
    date = Column(String)

# BUDGET
class Budget(Base):
    __tablename__ = "budgets"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer)
    month = Column(String)
    amount = Column(Integer)