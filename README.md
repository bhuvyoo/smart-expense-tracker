# 💰 SET – Smart Expense Tracker

A full-stack expense tracking web application built to manage daily expenses, visualize spending patterns, and provide basic financial insights.

## 🚀 Features

### 🔐 Authentication
- User Signup & Login
- User-specific expense tracking

### 💸 Expense Management
- Add expenses (title, amount, date)
- Delete expenses
- View all past transactions

### 🤖 Smart Categorization
Automatically detects category based on title:

- 🍔 Food → Zomato, Swiggy, Restaurants
- 🚗 Transport → Uber, Petrol, Bus, Train
- 🎬 Subscription → Netflix, Spotify, Recharge

### 📊 Visualization
- Interactive line chart showing spending trend

### 📱 UI
- Clean and minimal design
- Mobile-friendly layout


## 🛠 Tech Stack

**Frontend**
- React (Vite)
- Recharts

**Backend**
- FastAPI (Python)

**Database**
- SQLite


## 📁 Project Structure
smart-expense-tracker/
│
├── backend/
│ ├── app/
│ ├── main.py
│ ├── requirements.txt
│
├── frontend/
│ ├── src/
│ ├── package.json
│
└── README.md

## ▶️ Run Locally

### 🔧 Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn backend.app.main:app --reload

### 💻 Frontend
cd frontend
npm install
npm run dev

💡 Future Improvements
Recurring expense detection
Monthly analytics dashboard
AI-based spending prediction
Deployment (Vercel + Render)
Mobile app version

🌟 Learning Outcomes
Full-stack development (React + FastAPI)
API integration
State management
Data visualization
Real-world application design

📬 Contact
GitHub: https://github.com/bhuvyoo/smart-expense-tracker
