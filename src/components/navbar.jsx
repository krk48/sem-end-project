import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { clearCurrentUser, getCurrentUser } from "../utils/storage";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const hideNav = ["/login","/register","/admin-login"].includes(location.pathname);
  if(hideNav) return null;

  const user = getCurrentUser();

  const links = [
    { to:"/dashboard",label:"Dashboard" },
    { to:"/add-meal",label:"Add Meal" },
    { to:"/history",label:"Meal History" },
    { to:"/recommend",label:"Recommendations" },
  ];

  return(
    <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-3 px-4">

        <button onClick={()=>navigate("/dashboard")} className="flex items-center gap-2">
          <div className="h-8 w-8 bg-gradient-to-tr from-emerald-400 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-slate-950">
            N
          </div>
          <span className="text-slate-100 font-semibold">NutriBalance Kids</span>
        </button>

        <nav className="hidden md:flex gap-2">
          {links.map(l=>(
            <NavLink key={l.to} to={l.to} className={({isActive}) =>
              `px-3 py-1.5 rounded-full text-sm transition ${
                isActive ? "bg-slate-900 text-primary" : "text-slate-300 hover:bg-slate-800"
              }`
            }>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {user && (
          <button
            onClick={()=>{ clearCurrentUser(); navigate("/login"); }}
            className="text-xs text-red-300 border border-red-400/40 px-3 py-1 rounded-lg hover:bg-red-500/10"
          >
            Logout
          </button>
        )}

      </div>
    </header>
  );
}
