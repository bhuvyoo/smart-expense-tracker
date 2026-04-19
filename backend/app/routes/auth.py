from fastapi import APIRouter, Body
from backend.app.services.auth_service import (
    signup_user, login_user, send_otp, verify_otp, reset_password
)

router = APIRouter()

@router.post("/signup")
def signup(data: dict = Body(...)):
    return signup_user(data["name"], data["email"], data["password"])

@router.post("/login")
def login(data: dict = Body(...)):
    return login_user(data["email"], data["password"])

@router.post("/send-otp")
def send(data: dict = Body(...)):
    return send_otp(data["email"])

@router.post("/verify-otp")
def verify(data: dict = Body(...)):
    return verify_otp(data["email"], data["otp"])

@router.post("/reset-password")
def reset(data: dict = Body(...)):
    return reset_password(data["email"], data["new_password"])