# ======================
# AI PREDICTION
# ======================
def predict_spending(expenses):
    if not expenses:
        return 0

    avg = sum(e.amount for e in expenses) / len(expenses)
    return int(avg * 30)


# ======================
# ALERT CHECK
# ======================
def detect_overspending(total, budget=10000):
    if total > budget:
        return "⚠ You may overspend this month"
    return "✅ You are on track"