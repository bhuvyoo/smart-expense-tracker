from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.database import engine
from backend.app.models import Base

# ROUTES
from backend.app.routes import expense
from backend.app.routes import auth   # 👈 ADD THIS

app = FastAPI()

# ================= CORS =================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (frontend)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= DATABASE =================
Base.metadata.create_all(bind=engine)

# ================= ROUTERS =================
app.include_router(expense.router)
app.include_router(auth.router)   # 👈 ADD THIS

# ================= TEST =================
@app.get("/")
def home():
    return {"message": "Backend running 🚀"}