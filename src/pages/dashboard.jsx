import { useEffect, useState } from "react";
import { getMeals, saveMeals } from "../utils/storage";
import { calculateTotals } from "../utils/nutrientcalc";

export default function Dashboard() {
  const [meals, setMeals] = useState([]);
  const [totals, setTotals] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
  });

  // Load meals initially
  useEffect(() => {
    loadMeals();
  }, []);

  const loadMeals = () => {
    const m = getMeals() || [];
    setMeals(m);
    setTotals(calculateTotals(m));
  };

  // 🔥 Full working reset (fix)
  const resetDay = () => {
    if (!confirm("Reset today's meals and start fresh?")) return;

    saveMeals([]);        // clears data
    setMeals([]);         // clears UI
    setTotals({           // resets macro
      calories:0, protein:0, carbs:0, fats:0
    });
  };

  const todayCount = meals.length;
  const macroCompletion = (current, target) =>
    Math.min(100, Math.round((current / target) * 100) || 0);

  return (
    <div className="space-y-6">

      {/* Header + Reset Button */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            Daily Nutrition Overview
          </h1>
          <p className="text-xs text-slate-400 mt-1">Track today's meals & nutrients.</p>
        </div>

        <button
          onClick={resetDay}
          className="px-3 py-1 text-xs rounded-lg border border-red-400/50 text-red-300
          hover:bg-red-500/10 transition active:scale-95"
        >
          🔄 Reset Day
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Meals logged" value={todayCount} badge="Activity" />
        <StatCard label="Calories" value={`${totals.calories} kcal`} badge="Energy" />
        <StatCard label="Protein" value={`${totals.protein} g`} badge="Growth" />
        <StatCard label="Carbs / Fats" value={`${totals.carbs}/${totals.fats} g`} badge="Fuel" />
      </div>

      {/* Macro Bars */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-3xl p-4 bg-slate-900/60 border border-slate-800">
          <h2 className="text-sm font-semibold text-slate-100">Macro Completion</h2>
          <p className="text-[11px] text-slate-400 mb-3">Today's progress summary</p>

          <Progress label="Calories" value={macroCompletion(totals.calories,1800)} />
          <Progress label="Protein" value={macroCompletion(totals.protein,40)} />
          <Progress label="Carbohydrates" value={macroCompletion(totals.carbs,220)} />
          <Progress label="Fats" value={macroCompletion(totals.fats,50)} />
        </div>

        {/* Recent Meals */}
        <div className="rounded-3xl p-4 bg-slate-900/60 border border-slate-800">
          <h2 className="text-sm font-semibold text-slate-100">Recent Meals</h2>
          <p className="text-[11px] text-slate-400 mb-3">Last 5 entries</p>

          {meals.length === 0 ? (
            <p className="text-xs text-slate-500">No meals today — add from Add Meal.</p>
          ) : (
            <ul className="space-y-2 text-xs">
              {meals.slice().reverse().slice(0,5).map(m => (
                <li key={m.id}
                  className="flex justify-between p-2 rounded-xl border border-slate-700 bg-slate-950/70
                  hover:border-emerald-500/50">
                  <div>
                    <p className="text-slate-100">{m.foodName}</p>
                    <p className="text-[11px] text-slate-500">{m.mealType} • {m.quantity} g</p>
                  </div>
                  <div className="text-right text-[10px] text-slate-300">
                    {m.calories} kcal<br/>
                    P{m.protein} • C{m.carbs} • F{m.fats}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

    </div>
  );
}

function StatCard({ label, value, badge }) {
  return (
    <div className="rounded-3xl p-4 bg-slate-950 border border-slate-800">
      <p className="text-[10px] uppercase text-slate-500">{badge}</p>
      <p className="text-xs text-slate-400 mt-1">{label}</p>
      <p className="text-lg text-slate-50 font-semibold mt-2">{value}</p>
    </div>
  );
}

function Progress({ label, value }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-[11px] text-slate-400">
        <span>{label}</span><span>{value}%</span>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-2 mt-1 overflow-hidden">
        <div
          style={{ width: `${value}%` }}
          className={`h-full transition duration-500 rounded-full 
            ${value<40 ? "bg-red-500" : value<80 ? "bg-yellow-400" : "bg-emerald-400"}`}
        />
      </div>
    </div>
  );
}
