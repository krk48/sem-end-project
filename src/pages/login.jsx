import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUsers, setCurrentUser } from "../utils/storage";

export default function Login({ setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Both email and password are required.");
      return;
    }

    const users = getUsers();
    const found = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!found) {
      setError("Invalid credentials. Please check or register first.");
      return;
    }

    setCurrentUser({ email: found.email, name: found.name });
    setUser({ email: found.email, name: found.name });
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="grid w-full max-w-4xl gap-8 md:grid-cols-2">

        {/* -------- Left Side Content -------- */}
        <div className="hidden flex-col justify-center md:flex">
          <div className="mb-4 inline-flex items-center rounded-full border border-emerald-500/40 bg-slate-900/60 px-3 py-1 text-xs text-emerald-300">
            <span className="mr-1 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Real-time diet and nutrient tracking
          </div>

          <h1 className="mb-4 text-3xl font-bold text-slate-50 md:text-4xl">
            Welcome back to{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              NutriBalance Kids
            </span>
          </h1>

          <p className="text-sm text-slate-400">
            Log in to monitor daily meals, detect early nutrient deficits, and
            receive age-appropriate diet recommendations for children and
            adolescents.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3 text-xs text-slate-300">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 backdrop-blur">
              <p className="font-semibold text-emerald-300">Balanced</p>
              <p className="mt-1 text-[11px] text-slate-400">
                Calorie & macro overview per day.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 backdrop-blur">
              <p className="font-semibold text-cyan-300">Deficits</p>
              <p className="mt-1 text-[11px] text-slate-400">
                Alerts when protein & calories drop.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 backdrop-blur">
              <p className="font-semibold text-fuchsia-300">Insights</p>
              <p className="mt-1 text-[11px] text-slate-400">
                Weekly summaries for pediatric follow-up.
              </p>
            </div>
          </div>
        </div>

        {/* -------- Login Card -------- */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-tr from-emerald-500/20 via-cyan-500/10 to-fuchsia-500/20 blur-3xl" />
          
          <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-soft backdrop-blur">
            <h2 className="mb-1 text-xl font-semibold text-slate-50">
              Login to continue
            </h2>
            <p className="mb-4 text-xs text-slate-400">
              Use the same credentials you registered with.
            </p>

            {error && (
              <div className="mb-3 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                {error}
              </div>
            )}

            <form className="space-y-3" onSubmit={handleSubmit}>
              <div className="space-y-1 text-xs">
                <label className="text-slate-300" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="parent@example.com"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 outline-none transition"
                  required
                />
              </div>

              <div className="space-y-1 text-xs">
                <label className="text-slate-300" htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min 6 characters"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 outline-none transition"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 shadow-soft hover:scale-[1.01] active:scale-95 transition"
              >
                Login
              </button>
            </form>

            {/* -------- Register + Admin Access -------- */}
            <div className="mt-4 text-center text-[11px] text-slate-400 space-y-1">
              <p>
                New here?{" "}
                <Link to="/register" className="text-emerald-300 font-medium hover:text-emerald-200">
                  Create an account
                </Link>
              </p>

              {/* 🔥 ADMIN LOGIN ACCESS BUTTON */}
              <p
                onClick={() => navigate("/admin-login")}
                className="text-red-400 cursor-pointer hover:text-red-300 hover:underline"
              >
                Login as Admin
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
