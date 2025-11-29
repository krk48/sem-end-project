import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getUsers,
  saveUsers,
  setCurrentUser,
} from "../utils/storage";

export default function Register({ setUser }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("All fields are required.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    const users = getUsers();
    const exists = users.find((u) => u.email === form.email);
    if (exists) {
      setError("User with this email already exists. Please login.");
      return;
    }

    const newUser = {
      name: form.name,
      email: form.email,
      password: form.password,
    };
    users.push(newUser);
    saveUsers(users);

    setCurrentUser({ name: form.name, email: form.email });
    setUser({ name: form.name, email: form.email });

    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-soft backdrop-blur">
        <h2 className="mb-1 text-xl font-semibold text-slate-50">
          Create a parent account
        </h2>
        <p className="mb-4 text-xs text-slate-400">
          One account can manage diet logs for multiple children.
        </p>

        {error && (
          <div className="mb-3 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
            {error}
          </div>
        )}

        <form className="space-y-3" onSubmit={handleSubmit}>
          <div className="space-y-1 text-xs">
            <label className="text-slate-300" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Parent name"
              className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30"
              required
            />
          </div>

          <div className="space-y-1 text-xs">
            <label className="text-slate-300" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30"
              required
            />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1 text-xs">
              <label className="text-slate-300" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min 6 characters"
                className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30"
                required
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-slate-300" htmlFor="confirm">
                Confirm Password
              </label>
              <input
                id="confirm"
                name="confirm"
                type="password"
                value={form.confirm}
                onChange={handleChange}
                placeholder="Repeat password"
                className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full transform rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 shadow-soft transition hover:scale-[1.01] hover:shadow-emerald-500/40 active:scale-95"
          >
            Create account
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] text-slate-400">
          Already registered?{" "}
          <Link
            to="/login"
            className="font-medium text-emerald-300 hover:text-emerald-200"
          >
            Login instead
          </Link>
        </p>
      </div>
    </div>
  );
}
