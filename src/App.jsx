import {
  Routes,
  Route,
  Navigate,
  useLocation,
  NavLink,
  useNavigate,
} from "react-router-dom";
import { useEffect, useState } from "react";

// User Pages
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Dashboard from "./pages/dashboard.jsx";
import AddMeal from "./pages/addmeal.jsx";
import MealHistory from "./pages/mealhistory.jsx";
import Recommend from "./pages/recommend.jsx";



// Admin Pages
import AdminLogin from "./pages/adminlogin.jsx";
import Admin from "./pages/admin.jsx"; // <-- corrected

// Utils
import { clearCurrentUser, getCurrentUser } from "./utils/storage";


// ------------------------------- NAVBAR ------------------------------- //

const navLinkClasses =
  "px-3 py-1.5 text-sm rounded-full transition-all duration-200 hover:bg-slate-800 hover:text-primary";

function Navbar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  // hide navbar on login screens
  const hideNav = ["/login", "/register", "/admin-login"].includes(location.pathname);
  if (hideNav) return null;

  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/add-meal", label: "Add Meal" },
    { to: "/history", label: "Meal History" },
    { to: "/recommend", label: "Recommendations" }
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-emerald-400 shadow-soft">
            <span className="text-lg font-black text-slate-950">N</span>
          </div>
          <div className="leading-tight text-left">
            <span className="block text-xs font-semibold text-slate-400">FEDF-PS23</span>
            <span className="block text-sm font-bold">
              NutriBalance <span className="text-primary">Kids</span>
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `${navLinkClasses} ${isActive ? "bg-slate-900 text-primary" : "text-slate-300"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {user && (
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-slate-400 sm:block">
              Logged in as <span className="font-medium text-slate-100">{user.email}</span>
            </span>

            <button
              onClick={onLogout}
              className="rounded-full border border-slate-700 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-red-500 hover:bg-red-500/10 hover:text-red-400"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}


// ------------------------------- FOOTER ------------------------------- //

function Footer() {
  const location = useLocation();
  if (["/login", "/register", "/admin-login"].includes(location.pathname)) return null;

  return (
    <footer className="border-t border-slate-800 bg-slate-950/80">
      <div className="mx-auto max-w-6xl px-4 py-3 text-xs text-slate-500 flex justify-between">
        <span>© {new Date().getFullYear()} NutriBalance Kids</span>
        <span className="hidden sm:block">Powered by React + Vite + Tailwind</span>
      </div>
    </footer>
  );
}


// --------------------------- ROUTE PROTECTORS --------------------------- //

function ProtectedRoute({ children }) {
  return getCurrentUser() ? children : <Navigate to="/login" replace />;
}

function AdminProtectedRoute({ children }) {
  return localStorage.getItem("isAdmin") === "true"
    ? children
    : <Navigate to="/admin-login" replace />;
}


// -------------------------------- APP -------------------------------- //

export default function App() {
  const [user, setUser] = useState(getCurrentUser());

  const handleLogout = () => {
    clearCurrentUser();
    localStorage.removeItem("isAdmin");
    window.location.href = "/login";
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900">
      <Navbar user={user} onLogout={handleLogout} />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-6">

          <Routes>
            {/* user auth */}
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register setUser={setUser} />} />

            {/* user protected routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/add-meal" element={<ProtectedRoute><AddMeal /></ProtectedRoute>} />
            <Route path="/history" element={<ProtectedRoute><MealHistory /></ProtectedRoute>} />
            <Route path="/recommend" element={<ProtectedRoute><Recommend /></ProtectedRoute>} />

            {/* ADMIN */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminProtectedRoute><Admin /></AdminProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>

        </div>
      </main>

      <Footer />
    </div>
  );
}
