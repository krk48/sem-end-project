import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();
  
  // fixed admin credentials
  const ADMIN_USER = "krk_48";
  const ADMIN_PASS = "150406";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (username === ADMIN_USER && password === ADMIN_PASS) {
      localStorage.setItem("isAdmin", "true");
      navigate("/admin");  // redirect to admin dashboard
    } else {
      setError("Invalid admin login credentials ❌");
    }
  };

  return (
    <div className="h-[75vh] flex items-center justify-center">
      <div className="w-full max-w-xs bg-slate-900/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-6 shadow-xl">

        <h1 className="text-xl font-bold text-center mb-4 
          bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          Admin Login
        </h1>

        {error && (
          <p className="text-red-400 text-xs p-2 bg-red-500/10 border border-red-400/40 rounded-xl mb-3">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            type="text"
            placeholder="Admin Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-slate-900/70 border border-slate-700 text-sm p-2 rounded-xl focus:border-emerald-400 outline-none"
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-900/70 border border-slate-700 text-sm p-2 rounded-xl focus:border-emerald-400 outline-none"
          />

          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-900 font-semibold hover:opacity-90"
          >
            Login
          </button>
        </form>

        <button
          onClick={() => navigate("/login")}
          className="w-full text-xs text-slate-400 mt-4 hover:text-white"
        >
          ← Back to User Login
        </button>
      </div>
    </div>
  );
}
