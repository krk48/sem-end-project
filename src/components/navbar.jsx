import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  const hide = ["/login", "/register", "/admin-login"].includes(location.pathname);
  if (hide) return null;

  const links = [
    { to: "/dashboard", label: "🏠 Dashboard" },
    { to: "/add-meal", label: "➕ Add Meal" },
    { to: "/history", label: "📄 History" },
    { to: "/recommend", label: "💡 Recommend" },
  ];

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="backdrop-blur-xl bg-slate-900/70 border-b border-slate-800 sticky top-0 z-50"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        
        {/* Logo */}
        <motion.h1
          onClick={() => navigate("/dashboard")}
          whileHover={{ scale: 1.06 }}
          className="font-bold text-lg bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent cursor-pointer"
        >
          NutriBalance Kids
        </motion.h1>

        {/* Nav Links */}
        <div className="flex gap-2">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-xl text-sm duration-300
                ${isActive ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/30" :
                "text-slate-300 hover:text-emerald-400 hover:bg-slate-800"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Logout */}
        {user && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onLogout}
            className="px-3 py-1 bg-red-500/20 text-red-300 rounded-lg border border-red-500/40 hover:bg-red-500 hover:text-white hover:border-red-500 transition"
          >
            Logout
          </motion.button>
        )}
      </div>
    </motion.nav>
  );
}
