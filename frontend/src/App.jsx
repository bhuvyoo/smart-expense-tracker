import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

function App() {
  const [mode, setMode] = useState("login");
  const [user, setUser] = useState(null);

  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(0);
  const [goal, setGoal] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    title: "",
    amount: "",
    date: ""
  });

  // ================= AUTO CATEGORY =================
  const autoCategory = (title) => {
    title = title.toLowerCase();

    // 🍔 FOOD
    if (
      title.includes("zomato") ||
      title.includes("swiggy") ||
      title.includes("ubereats") ||
      title.includes("hotel") ||
      title.includes("restaurant") ||
      title.includes("restaurent")
    ) {
      return { name: "Food", emoji: "🍔" };
    }

    // 🚗 TRANSPORT
    if (
      title.includes("uber") ||
      title.includes("ola") ||
      title.includes("rapido") ||
      title.includes("bus") ||
      title.includes("train") ||
      title.includes("petrol") ||
      title.includes("fuel") ||
      title.includes("namma yatri")
    ) {
      return { name: "Transport", emoji: "🚗" };
    }

    // 🎬 SUBSCRIPTIONS
    if (
      title.includes("netflix") ||
      title.includes("spotify") ||
      title.includes("amazon") ||
      title.includes("amazon prime") ||
      title.includes("hotstar") ||
      title.includes("wifi") ||
      title.includes("recharge")
    ) {
      return { name: "Subscription", emoji: "🎬" };
    }

    return { name: "Other", emoji: "💳" };
  };

  // ================= AUTH =================
  const signup = async () => {
    await fetch("http://192.168.1.5:8000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        password: form.password
      })
    });

    alert("Signup successful");
    setMode("login");
  };

  const login = async () => {
    const res = await fetch("http://192.168.1.5:8000/login", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        email: form.email,
        password: form.password
      })
    });

    const data = await res.json();

    if (data.user_id) {
      setUser(data);
      fetchExpenses(data.user_id);
      fetchBudget(data.user_id);
    } else {
      alert("Invalid login");
    }
  };

  // ================= FETCH =================
  const fetchExpenses = async (id) => {
    const res = await fetch(`http://192.168.1.5:8000/get-expenses/${id}`);
    setExpenses(await res.json());
  };

  const fetchBudget = async (id) => {
    const month = new Date().toISOString().slice(0, 7);

    const res = await fetch(
      `http://192.168.1.5:8000/get-budget/${id}/${month}`
    );

    const data = await res.json();

    if (data.amount) {
      setBudget(data.amount);
      setGoal(data.goal || "");
      setMode("dashboard");
    } else {
      setMode("onboarding");
    }
  };

  // ================= SAVE BUDGET =================
  const saveBudget = async () => {
    const month = new Date().toISOString().slice(0, 7);

    await fetch("http://192.168.1.5:8000/set-budget", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        user_id: user.user_id,
        month,
        amount: Number(budget),
        goal
      })
    });

    setMode("dashboard");
  };

  // ================= ADD =================
  const addExpense = async () => {
    if (!form.title || !form.amount || !form.date) {
      alert("Fill all fields");
      return;
    }

    const cat = autoCategory(form.title);

    await fetch("http://192.168.1.5:8000/add-expense", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        title: form.title,
        amount:Number(form.amount),
        category: cat.name,
        date: form.date,
        user_id:user.user_id
      })
    });

    setForm({ ...form, title:"", amount:"", date:"" });
    fetchExpenses(user.user_id);
  };

  const deleteExpense = async (id) => {
    await fetch(`http://192.168.1.5:8000/delete-expense/${id}`, {
      method:"DELETE"
    });

    fetchExpenses(user.user_id);
  };

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  // ================= AI =================
  const predicted = useMemo(() => {
    if (expenses.length === 0) return 0;
    const avg = total / expenses.length;
    return Math.round(avg * 30);
  }, [expenses]);

  const alertMsg =
    predicted > budget
      ? "⚠️ You may overspend this month"
      : "✅ You are on track";

  const chartData = expenses.map((e, i) => ({
    day: i + 1,
    amount: e.amount
  }));

  const categoryData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + e.amount;
    });
    return Object.entries(map);
  }, [expenses]);

  const subscriptions = expenses.filter(
    (e) => e.category === "Subscription"
  );

  // ================= LOGIN UI =================
  if (!user) {
    return (
      <div style={{padding:40}}>
        <h1>{mode==="login"?"Login":"Signup"}</h1>

        {mode==="signup" && (
          <input placeholder="Name"
            onChange={(e)=>setForm({...form,name:e.target.value})}/>
        )}

        <input placeholder="Email"
          onChange={(e)=>setForm({...form,email:e.target.value})}/>

        <input type="password" placeholder="Password"
          onChange={(e)=>setForm({...form,password:e.target.value})}/>

        <br/><br/>

        {mode==="login" ? (
          <>
            <button onClick={login}>Login</button>
            <button onClick={()=>setMode("signup")}>Signup</button>
          </>
        ) : (
          <>
            <button onClick={signup}>Signup</button>
            <button onClick={()=>setMode("login")}>Back</button>
          </>
        )}
      </div>
    );
  }

  // ================= ONBOARDING =================
  if (mode === "onboarding") {
    return (
      <div style={{padding:40}}>
        <h1>Welcome {user.name}</h1>

        <input placeholder="Monthly Budget"
          onChange={(e)=>setBudget(e.target.value)}/>

        <button onClick={saveBudget}>Start</button>
      </div>
    );
  }

  // ================= DASHBOARD =================
  return (
    <div style={bg}>
      <div style={phone}>

        <h2 style={{color:"white"}}>Welcome {user.name} 👋</h2>

        <motion.div style={card}>
          <h3>Budget ₹ {budget}</h3>
          <p>Remaining ₹ {budget - total}</p>
        </motion.div>

        <p style={{color:"white"}}>{alertMsg}</p>

        {/* GRAPH */}
        <div style={{height:200}}>
          <ResponsiveContainer>
            <LineChart data={chartData}>
              <XAxis dataKey="day" stroke="#ccc"/>
              <YAxis stroke="#ccc"/>
              <Tooltip/>
              <Line dataKey="amount" stroke="#9333ea"/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* INPUT */}
        <input placeholder="Title"
          value={form.title}
          onChange={(e)=>setForm({...form,title:e.target.value})}
          style={input}/>

        <input placeholder="Amount"
          value={form.amount}
          onChange={(e)=>setForm({...form,amount:e.target.value})}
          style={input}/>

        <input type="date"
          value={form.date}
          onChange={(e)=>setForm({...form,date:e.target.value})}
          style={input}/>

        <button onClick={addExpense} style={btn}>Add</button>

        {/* LIST */}
        {expenses.map(e=>{
          const cat = autoCategory(e.title);
          return (
            <motion.div key={e.id} style={item}>
              {cat.emoji} {e.title} - ₹{e.amount}
              <button onClick={()=>deleteExpense(e.id)}>❌</button>
            </motion.div>
          );
        })}

        {/* BREAKDOWN */}
        <h3 style={{color:"white"}}>Breakdown</h3>
        {categoryData.map(([c,a])=>(
          <div key={c} style={box}>{c} - ₹{a}</div>
        ))}

        {/* SUBSCRIPTIONS */}
        <h3 style={{color:"white"}}>Subscriptions</h3>
        {subscriptions.map(s=>(
          <div key={s.id} style={box}>🎬 {s.title}</div>
        ))}

      </div>
    </div>
  );
}

// ================= STYLES =================
const bg = {background:"#0f172a",height:"100vh",display:"flex",justifyContent:"center",alignItems:"center"};
const phone = {width:360,height:700,background:"#020617",borderRadius:30,padding:20,overflowY:"auto"};
const card = {background:"linear-gradient(135deg,#9333ea,#ec4899)",padding:15,borderRadius:15,color:"white"};
const input = {width:"100%",marginTop:10,padding:10,borderRadius:10};
const btn = {marginTop:10,padding:10,width:"100%",background:"#9333ea",color:"white",borderRadius:10};
const item = {background:"rgba(255,255,255,0.05)",marginTop:10,padding:10,borderRadius:10,color:"white"};
const box = {background:"#1e293b",padding:10,borderRadius:10,marginTop:5,color:"white"};

export default App;