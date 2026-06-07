import { useState } from "react";
import "./App.css";
import Dashboard from "./pages/Dashboard";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [loading, setLoading] = useState(false);

  const registerUser = async () => {
    if (!username || !password) { alert("Please fill all fields"); return; }
    setLoading(true);
    try {
      const response = await fetch("http://localhost:9090/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      console.log(data);
      alert("✅ Registered Successfully! Please login.");
      setMode("login");
    } catch (error) {
      alert("❌ Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  const loginUser = async () => {
    if (!username || !password) { alert("Please fill all fields"); return; }
    setLoading(true);
    try {
      const response = await fetch("http://localhost:9090/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const token = await response.text();
      localStorage.setItem("token", token);
      setIsLoggedIn(true);
    } catch (error) {
      alert("❌ Login Failed");
    } finally {
      setLoading(false);
    }
  };

  if (isLoggedIn) return <Dashboard />;

  return (
    <div className="auth-page">
      <div className="auth-wrapper">

        {/* ── Welcome Heading ── */}
        <div className="auth-welcome">
          <span className="emoji">👋</span>
          <h1>Hey there, Welcome!</h1>
          <p>💸 Expense Tracker — Take control of your money</p>
        </div>

        {/* ── Card ── */}
        <div className="auth-card">

          {/* Tab Switch */}
          <div className="auth-tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </div>

          {/* Dynamic Title */}
          {mode === "register" ? (
            <>
              <p className="section-title">🎉 Let's create an account for you!</p>
              <p className="section-sub">Join us and start tracking your expenses today.</p>
            </>
          ) : (
            <>
              <p className="section-title">🔐 Welcome back!</p>
              <p className="section-sub">Login to see your expenses.</p>
            </>
          )}

          {/* Fields */}
          <div className="field">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (mode === "login" ? loginUser() : registerUser())}
            />
          </div>

          {/* Submit */}
          <button
            className="btn-auth"
            onClick={mode === "login" ? loginUser : registerUser}
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "🚀 Login"
              : "✨ Create Account"}
          </button>

          <p className="auth-note">
            {mode === "login"
              ? "Don't have an account? Switch to Register above."
              : "Already have an account? Switch to Login above."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;