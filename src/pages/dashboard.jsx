import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getMeals, saveMeals } from "../utils/storage";
import { calculateTotals } from "../utils/nutrientcalc";

export default function Dashboard() {
  const [meals, setMeals] = useState([]);
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fats: 0 });

  useEffect(() => {
    const m = getMeals();
    setMeals(m);
    setTotals(calculateTotals(m));
  }, []);

  // ------------------ FIXED RESET FUNCTION ------------------
  const resetDay = () => {
    const confirmReset = window.confirm("⚠ Reset all today's logged meals?");
    if (!confirmReset) return;

    saveMeals([]);                         // CLEAR STORAGE
    setMeals([]);                          // CLEAR UI STATE
    setTotals({ calories: 0, protein: 0, carbs: 0, fats: 0 }); // RESET TOTALS
  };
  // -----------------------------------------------------------

  const percent = (v, t) => Math.min(100, Math.round((v / t) * 100));

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="space-y-8"
    >
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Dashboard Overview
          </h1>
          <p className="text-xs text-slate-400 mt-1 tracking-wider">
            Track today's nutrition & meal intake visually
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={resetDay}
          className="px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/50 text-red-300 hover:bg-red-500 hover:text-white transition font-semibold shadow-lg shadow-red-500/20"
        >
          🔁 Reset Today
        </motion.button>
      </motion.div>

      {/* STATS */}
      <div className="grid gap-5 md:grid-cols-4">
        <StatCard label="Meals Logged" value={meals.length} />
        <StatCard label="Calories" value={`${totals.calories} kcal`} />
        <StatCard label="Protein" value={`${totals.protein} g`} />
        <StatCard label="Carbs / Fats" value={`${totals.carbs}g / ${totals.fats}g`} />
      </div>

      {/* MACROS */}
      <div className="card-glass p-6 space-y-4">
        <h2 className="text-sm font-semibold text-slate-100">Daily Macro Completion</h2>
        <MacroBar label="Calories" value={percent(totals.calories, 1800)} />
        <MacroBar label="Protein" value={percent(totals.protein, 40)} />
        <MacroBar label="Carbs" value={percent(totals.carbs, 220)} />
        <MacroBar label="Fats" value={percent(totals.fats, 50)} />
      </div>

      {/* MEAL SNAPSHOT */}
      <div className="card-glass p-6">
        <h2 className="text-sm font-semibold text-slate-100">Recent Meal Activity</h2>

        {meals.length === 0 ? (
          <p className="text-xs text-slate-500 mt-2">No meals added yet today.</p>
        ) : (
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-2 text-xs">
            {meals.slice().reverse().slice(0, 6).map((m) => (
              <motion.li
                key={m.id}
                whileHover={{ scale: 1.02 }}
                className="flex justify-between items-center bg-slate-900/70 px-4 py-2 rounded-xl border border-slate-700 text-slate-200"
              >
                <div>
                  <p className="font-medium">{m.foodName}</p>
                  <p className="text-[10px] text-slate-400">{m.mealType} • {m.quantity}g</p>
                </div>
                <p className="text-[11px] text-emerald-300">
                  {m.calories} kcal • P{m.protein} • C{m.carbs} • F{m.fats}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </motion.div>
  );
}


/* COMPONENTS */

function StatCard({ label, value }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} className="card-glass p-5 shadow-xl shadow-black/40">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold text-slate-50">{value}</p>
    </motion.div>
  );
}

function MacroBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] text-slate-400">
        <span>{label}</span><span>{value}%</span>
      </div>
      <div className="w-full bg-slate-800 h-2 rounded-full mt-1 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className={`h-full rounded-full ${value < 50 ? "bg-red-500" : "bg-green-400"}`}
          transition={{ duration: 0.8 }}
        />
      </div>
    </div>
  );
}
