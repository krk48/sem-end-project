import { useEffect, useState } from "react";
import { getMeals } from "../utils/storage";

// Recommended Daily Allowance
const RDA = {
  calories: 2000,
  protein: 50,
  carbs: 275,
  fats: 60,
};

export default function Recommend() {
  const [totals, setTotals] = useState({ calories:0, protein:0, carbs:0, fats:0 });
  const [generatedMeal, setGeneratedMeal] = useState([]);

  useEffect(() => {
    const meals = getMeals() || [];

    const sum = {
      calories: meals.reduce((a,b)=>a+b.calories,0),
      protein : meals.reduce((a,b)=>a+b.protein ,0),
      carbs   : meals.reduce((a,b)=>a+b.carbs   ,0),
      fats    : meals.reduce((a,b)=>a+b.fats    ,0),
    };

    setTotals(sum);
  }, []);


  /* ───── AI MEAL GENERATOR ───── */
  const generateMealPlan = () => {
    const { calories, protein, carbs, fats } = totals;
    let meal = [];

    if (protein < RDA.protein*0.8) meal.push("🥚 1 Boiled Egg", "🥛 1 Glass Milk", "🧀 50g Paneer");
    if (carbs < RDA.carbs*0.8)   meal.push("🍚 1 Cup Rice", "🥞 2 Idli", "🍞 1 Chapati");
    if (fats < RDA.fats*0.7)     meal.push("🥜 20g Peanuts", "🥥 Coconut Slice", "🧈 1 tsp Ghee");
    if (calories < RDA.calories*0.75) meal.push("🍌 Banana", "🥛 Milk", "🥜 Nuts Mix");

    if(meal.length === 0) meal.push("✨ Your nutrition is balanced today. No meal required!");

    setGeneratedMeal(meal);
  };


  /* ───── NUTRIENT BAR COMPONENT ───── */
  const barCard = (label,key) => {
    const consumed  = totals[key];
    const required  = RDA[key];
    const percent   = Math.round((consumed/required)*100);
    const remaining = Math.max(0,100-percent);

    let barColor = "bg-red-500"; 
    if(percent >= 60) barColor = "bg-yellow-400";
    if(percent >= 90) barColor = "bg-emerald-400";

    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-2">

        <div className="flex justify-between text-xs text-slate-300">
          <span>{label}</span>
          <span>{percent}% consumed — {remaining}% left</span>
        </div>

        <div className="h-2 w-full bg-slate-800 rounded overflow-hidden">
          <div style={{width:`${Math.min(percent,100)}%`}} className={`h-full ${barColor} transition-all duration-300`} />
        </div>

        {percent < 60 && (
          <p className="text-[11px] bg-red-500/10 border border-red-400/30 text-red-300 p-2 rounded">
            🔴 Very Low — improve intake.
            <br />
            {key==="protein" && "Milk, Eggs, Paneer, Sprouts"}
            {key==="calories"&& "Banana, Rice, Nuts, Ghee"}
            {key==="carbs"   && "Idli, Rice, Chapati, Oats"}
            {key==="fats"    && "Nuts, Peanut Butter, Milk"}
          </p>
        )}

        {percent >= 60 && percent < 90 && (
          <p className="text-[11px] bg-yellow-500/10 border border-yellow-400/30 text-yellow-300 p-2 rounded">
            🟡 Moderate — Can be improved.
          </p>
        )}

        {percent >= 90 && (
          <p className="text-[11px] bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 p-2 rounded">
            🟢 Excellent balance maintained.
          </p>
        )}

      </div>
    );
  };


  return (
    <div className="min-h-[85vh] space-y-6 py-8 flex flex-col">

      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
        Smart Nutrition Recommendation System
      </h1>


      {/* INTERACTIVE AI SUMMARY */}
      <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">

        <h2 className="text-sm font-bold text-slate-100">AI Nutrition Assessment:</h2>

        {(() => {
          const list = [];
          const {calories,protein,carbs,fats} = totals;

          if(calories<RDA.calories*0.6) list.push("🔴 Very low calories — add rice, banana, nuts.");
          else if(calories<RDA.calories*0.9) list.push("🟡 Calories slightly low — increase portion.");
          else if(calories<=RDA.calories*1.1) list.push("🟢 Energy intake is balanced.");
          else list.push("🟠 High calories — reduce fried food.");

          if(protein<RDA.protein*0.6) list.push("🔴 Low protein — essential for muscle growth. Add milk/egg.");
          else if(protein<RDA.protein*0.9) list.push("🟡 Slight protein drop — curd or paneer helps.");
          else if(protein<=RDA.protein*1.2) list.push("🟢 Protein balanced.");
          else list.push("🟠 Too much protein — balance with carbs.");

          if(carbs<RDA.carbs*0.6) list.push("🔴 Carbs very low — weakness possible. Add idli/rice.");
          else if(carbs<RDA.carbs*0.9) list.push("🟡 Carbs slightly less — 1 more serving recommended.");
          else if(carbs<=RDA.carbs*1.2) list.push("🟢 Carbs balanced.");
          else list.push("🟠 Carbs high — reduce bread & sugar.");

          if(fats<RDA.fats*0.5) list.push("🔴 Good fats low — nuts & ghee required.");
          else if(fats<RDA.fats*0.9) list.push("🟡 Moderate fats — little more required.");
          else if(fats<=RDA.fats*1.2) list.push("🟢 Healthy fat intake balanced.");
          else list.push("🟠 High fat — avoid fried food.");

          return list.map((item,i)=>(
            <p key={i} className="text-xs text-slate-300 bg-slate-950/60 p-2 rounded border border-slate-800">
              {item}
            </p>
          ));
        })()}

      </div>


      {/* MACRO BAR DISPLAY */}
      <div className="grid md:grid-cols-4 gap-4 flex-1">
        {barCard("Calories","calories")}
        {barCard("Protein","protein")}
        {barCard("Carbs","carbs")}
        {barCard("Fats","fats")}
      </div>


      {/* ====== GENERATE MEAL BUTTON ====== */}
      <button
        onClick={generateMealPlan}
        className="mt-6 mx-auto block bg-gradient-to-r from-emerald-400 to-cyan-400 
                text-slate-950 font-bold px-5 py-2 rounded-xl shadow-soft 
                hover:scale-105 transition active:scale-95"
      >
        ⚡ Generate Personalized Meal Plan
      </button>


      {/* GENERATED MEAL RESULTS */}
      {generatedMeal.length > 0 && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <h2 className="text-sm font-bold text-emerald-300">🍽 Personalized Meal Plan</h2>

          {generatedMeal.map((item,i)=>(
            <p key={i} className="text-xs text-slate-300 bg-slate-800/60 p-2 rounded">
              {item}
            </p>
          ))}
        </div>
      )}

    </div>
  );
}
