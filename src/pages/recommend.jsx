import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getMeals } from "../utils/storage";

/* RDA VALUES */
const RDA = { calories: 2000, protein: 50, carbs: 275, fats: 60 };

export default function Recommend() {
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fats: 0 });
  const [generatedMeal, setGeneratedMeal] = useState([]);

  useEffect(() => {
    const meals = getMeals() || [];

    setTotals({
      calories: meals.reduce((a, b) => a + b.calories, 0),
      protein: meals.reduce((a, b) => a + b.protein, 0),
      carbs: meals.reduce((a, b) => a + b.carbs, 0),
      fats: meals.reduce((a, b) => a + b.fats, 0),
    });
  }, []);

  /* ---------- MEAL GENERATOR ---------- */
  const generateMealPlan = () => {
    const m = [];
    if (totals.protein < RDA.protein * 0.8) m.push("🥚 1 Boiled Egg, 🧀 50g Paneer, 🥛 Milk");
    if (totals.carbs < RDA.carbs * 0.8)   m.push("🍚 Rice, 🥞 Idli x2, 🍞 Chapati x1");
    if (totals.fats < RDA.fats * 0.7)     m.push("🥜 Peanuts, 🧈 1 tsp Ghee, 🥥 Coconut");
    if (totals.calories < RDA.calories*0.75) m.push("🍌 Banana, 🥛 Milk, 🥜 Dry Fruits Mix");
    if (m.length === 0) m.push("✨ Your nutrition balance is perfect today!");

    setGeneratedMeal(m);
  };

  /* ---------- BAR CARD COMPONENT ---------- */
  const MacroCard = ({ label, keyName, delay }) => {
    const consumed = totals[keyName];
    const req = RDA[keyName];
    const percent = Math.round((consumed / req) * 100);
    const left = Math.max(0, 100 - percent);

    const color = percent > 90 ? "from-emerald-400 to-lime-300"
                 : percent > 60 ? "from-yellow-400 to-amber-300"
                 : "from-red-500 to-pink-400";

    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
        className="card-glass p-5"
      >
        <p className="text-[11px] text-slate-300 flex justify-between">
          {label} <span>{percent}% consumed • {left}% left</span>
        </p>

        {/* Animated Progress Bar */}
        <div className="mt-2 h-2 w-full bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }} animate={{ width: `${percent}%` }} 
            transition={{ duration: 0.7 }} 
            className={`h-full bg-gradient-to-r ${color} rounded-full shadow-xl`} 
          />
        </div>

        {/* Condition Based Alerts */}
        {percent < 60 && (
          <Alert color="red" text={
            keyName === "protein" ? "Add Eggs, Paneer, Milk…" :
            keyName === "carbs" ? "Increase Rice, Idli, Oats…" :
            keyName === "fats" ? "Nuts, Peanut Butter recommended…" :
            "Increase high-energy foods…"
          }/>
        )}

        {percent >= 60 && percent < 90 && <Alert color="yellow" text="Moderate level — can improve." />}
        {percent >= 90 && <Alert color="emerald" text="Excellent balance maintained!" />}
      </motion.div>
    );
  };

  const Alert = ({ color, text }) => (
    <div className={`mt-2 p-2 text-[10px] rounded-xl bg-${color}-500/10 border border-${color}-400/40 text-${color}-300`}>
      {text}
    </div>
  );

  /* ---------- UI RENDER ---------- */

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      <motion.h1 
        initial={{ opacity: 0, y: -10 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6 }}
        className="text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
      >
        Smart Nutrition Recommendation System
      </motion.h1>


      {/* AI RECOMMENDATION SUMMARY */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        className="card-glass p-6 space-y-2"
      >
        <h2 className="text-sm font-semibold text-slate-100">AI Nutrition Analysis</h2>
        {(() => {
          const list = [];
          const { calories, protein, carbs, fats } = totals;

          if (calories < 1200) list.push("🔴 Calories extremely low → Increase bananas, rice, nuts.");
          else if (calories < 1800) list.push("🟡 Calories slightly low — improve portions.");
          else list.push("🟢 Healthy calorie intake.");

          if (protein < 30) list.push("🔴 Protein too low — add eggs/milk for growth.");
          else if (protein < 45) list.push("🟡 Slight protein drop — improve with paneer.");
          else list.push("🟢 Protein balanced.");

          if (carbs < 200) list.push("🟡 Low carbs — may reduce energy.");
          else list.push("🟢 Carbohydrates stable.");

          if (fats < 35) list.push("🟡 Fats low — nuts or peanut butter recommended.");
          else list.push("🟢 Fat intake healthy.");

          return list.map((msg, i) => (
            <motion.p key={i} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.4 + i*0.1 }}
              className="text-xs text-slate-300 bg-slate-900/50 p-2 border border-slate-800 rounded-lg"
            >{msg}</motion.p>
          ));
        })()}
      </motion.div>


      {/* ANIMATED MACRO CHART CARDS */}
      <div className="grid md:grid-cols-4 gap-4">
        <MacroCard label="Calories" keyName="calories" delay={0.25}/>
        <MacroCard label="Protein" keyName="protein" delay={0.33}/>
        <MacroCard label="Carbs" keyName="carbs" delay={0.41}/>
        <MacroCard label="Fats" keyName="fats" delay={0.47}/>
      </div>


      {/* MEAL GENERATOR CTA BUTTON */}
      <motion.button
        whileHover={{ scale:1.08 }} whileTap={{ scale:0.92 }}
        onClick={generateMealPlan}
        className="mx-auto mt-6 block bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-900 
                   font-bold px-6 py-3 rounded-xl shadow-lg shadow-cyan-400/30"
      >
        ⚡ Generate Personalized Meal Plan
      </motion.button>


      {/* OUTPUT BOX */}
      {generatedMeal.length > 0 && (
        <motion.div initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} className="card-glass p-6 space-y-2">
          <h2 className="text-sm font-semibold text-emerald-300">🍽 Suggested Meals</h2>
          {generatedMeal.map((m,i)=>(
            <p key={i} className="text-xs text-slate-200 bg-slate-800/60 p-2 rounded-xl">{m}</p>
          ))}
        </motion.div>
      )}

    </motion.div>
  );
}
