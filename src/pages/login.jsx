import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUsers, setCurrentUser } from "../utils/storage";

export default function Login({ setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Both fields are required");
      return;
    }

    const users = getUsers();
    const found = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!found) return setError("Invalid email or password");

    setCurrentUser(found);
    setUser(found);
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="grid w-full max-w-4xl gap-10 md:grid-cols-2">

        {/* -------- Left SECTION (unchanged UI, just polished) -------- */}
        <div className="hidden md:flex flex-col justify-center space-y-4">
          <div className="inline-flex items-center rounded-full border border-emerald-400/40 bg-slate-900/60 px-3 py-1 text-xs text-emerald-300 shadow-md shadow-emerald-500/10">
            <span className="h-2 w-2 mr-2 rounded-full bg-emerald-400 animate-pulse" />
            Real-time Nutrition Monitoring
          </div>

          <h1 className="text-4xl font-extrabold text-white leading-tight">
            Welcome to <br />
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent drop-shadow">
              NutriBalance Kids
            </span>
          </h1>

          <p className="text-[13px] text-slate-400 leading-relaxed w-72">
            A smarter way to track meals, detect nutrient gaps and support
            healthy growth for children & adolescents.
          </p>

          {/* Feature badges */}
          <div className="grid grid-cols-3 gap-3 text-xs text-slate-300 pt-2">
            {[
              ["Balanced", "Daily cal & macro stats"],
              ["Deficit Alert", "Auto nutrient gap detection"],
              ["Insights", "Daily performance summary"],
            ].map(([t, s], i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 hover:border-emerald-400/40 transition shadow-lg shadow-black/10"
              >
                <p className="font-semibold text-emerald-300 text-[13px]">{t}</p>
                <p className="text-[10px] text-slate-400 pt-1">{s}</p>
              </div>
            ))}
          </div>
        </div>

        {/* -------- LOGIN CARD (unchanged layout + premium polish) -------- */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[30px] bg-gradient-to-tr from-emerald-500/20 via-cyan-500/10 to-fuchsia-500/20 blur-2xl opacity-80 animate-pulse" />

          <div className="rounded-[30px] border border-slate-800 bg-slate-950/90 p-6 shadow-xl backdrop-blur-md hover:shadow-emerald-500/20 transition-all duration-300">
            <h2 className="text-xl font-semibold text-slate-50 mb-1">
              Sign In to Continue
            </h2>
            <p className="text-xs text-slate-400 mb-5">
              Access your dashboard and track nutrition progress.
            </p>

            {error && (
              <div className="mb-4 rounded-xl border border-red-500/50 bg-red-500/10 px-3 py-2 text-xs text-red-200 animate-shake">
                {error}
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1 text-xs">
                <label className="text-slate-300">Email</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="parent@example.com"
                  className="bg-slate-900/80 border border-slate-800 w-full px-3 py-2 text-sm rounded-xl text-slate-100 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 outline-none transition"
                />
              </div>

              <div className="space-y-1 text-xs">
                <label className="text-slate-300">Password</label>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  className="bg-slate-900/80 border border-slate-800 w-full px-3 py-2 text-sm rounded-xl text-slate-100 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 outline-none transition"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-semibold shadow-lg shadow-emerald-400/30 hover:scale-[1.02] active:scale-95 transition"
              >
                Login
              </button>
            </form>

            {/* REGISTER + ADMIN */}
            <div className="mt-5 text-center text-[11px] text-slate-400 space-y-1">
              <p>
                New here?{" "}
                <Link to="/register" className="text-emerald-300 hover:text-emerald-200">
                  Create Account
                </Link>
              </p>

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
