from backend.app.database import SessionLocal
from backend.app.models import User
import random

otp_store = {}  # temporary store

# ================= SIGNUP =================
def signup_user(name, email, password):
    db = SessionLocal()

    existing = db.query(User).filter(User.email == email).first()

    if existing:
        db.close()
        return {"error": "User already exists"}

    user = User(name=name, email=email, password=password)
    db.add(user)
    db.commit()
    db.refresh(user)
    db.close()

    return {"message": "Signup successful"}

# ================= LOGIN =================
def login_user(email, password):
    db = SessionLocal()

    user = db.query(User).filter(
        User.email == email,
        User.password == password
    ).first()

    db.close()

    if user:
        return {"user_id": user.id, "name": user.name}
    else:
        return {"error": "Invalid login"}

# ================= SEND OTP =================
def send_otp(email):
    otp = str(random.randint(1000, 9999))
    otp_store[email] = otp

    print(f"OTP for {email}: {otp}")  # console output

    return {"message": "OTP sent (check terminal)"}

# ================= VERIFY OTP =================
def verify_otp(email, otp):
    if otp_store.get(email) == otp:
        return {"message": "OTP verified"}
    return {"error": "Invalid OTP"}

# ================= RESET PASSWORD =================
def reset_password(email, new_password):
    db = SessionLocal()

    user = db.query(User).filter(User.email == email).first()

    if not user:
        db.close()
        return {"error": "User not found"}

    user.password = new_password
    db.commit()
    db.close()

    return {"message": "Password updated"}