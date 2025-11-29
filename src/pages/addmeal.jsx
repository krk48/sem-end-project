import { useState, useEffect } from "react";
import { FoodDatabase } from "../data/foods";
import { getMeals, saveMeals } from "../utils/storage";

export default function AddMeal() {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState(getMeals());

  const [form, setForm] = useState({
    foodName: "",
    quantity: 1,
    servings: 1,
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
    mealType: "Breakfast",
  });

  const [baseFood, setBaseFood] = useState(null);

  /* 🔥 when a food item is selected */
  const handleSelectFood = (food) => {
    const qty = food.defaultQty || 100;

    setBaseFood(food);
    setForm({
      foodName: food.name,
      quantity: qty,
      servings: 1,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fats: food.fats,
      mealType: "Breakfast",
    });

    setSearch("");
  };

  /* 🧠 auto recalc when quantity/servings change */
  useEffect(() => {
    if (!baseFood) return;
    const baseQty = baseFood.defaultQty || 100;
    const factor = (form.quantity * form.servings) / baseQty;

    setForm((prev) => ({
      ...prev,
      calories: (baseFood.calories * factor).toFixed(1),
      protein: (baseFood.protein * factor).toFixed(1),
      carbs: (baseFood.carbs * factor).toFixed(1),
      fats: (baseFood.fats * factor).toFixed(1),
    }));
  }, [form.quantity, form.servings, baseFood]);

  /* Save meal */
  const addMeal = (e) => {
    e.preventDefault();
    if (!form.foodName.trim()) return alert("Select a food item first!");

    const newMeal = {
      id: crypto.randomUUID(),
      ...form,
      quantity: Number(form.quantity),
      servings: Number(form.servings),
      calories: Number(form.calories),
      protein: Number(form.protein),
      carbs: Number(form.carbs),
      fats: Number(form.fats),
      date: new Date().toLocaleString(),
    };

    const updated = [...meals, newMeal];
    saveMeals(updated);
    setMeals(updated);

    setForm({
      foodName: "",
      quantity: 1,
      servings: 1,
      calories: "",
      protein: "",
      carbs: "",
      fats: "",
      mealType: "Breakfast",
    });

    setBaseFood(null);
    setSearch("");
    alert("Meal added successfully!");
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
        Add New Meal 🍽
      </h1>

      {/*  SEARCH FOOD */}
      <div className="space-y-2">
        <input
          className="w-full p-2 rounded-xl border border-slate-700 bg-slate-900"
          placeholder="Search food: Idli, Chapati, Rice, Milk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <div className="max-h-56 overflow-y-auto rounded-xl bg-slate-950 border border-slate-700 p-2">
            {FoodDatabase.filter((f) =>
              f.name.toLowerCase().includes(search.toLowerCase())
            ).map((item) => (
              <p
                key={item.name}
                onClick={() => handleSelectFood(item)}
                className="p-2 rounded cursor-pointer hover:bg-emerald-500/20"
              >
                {item.name} — 
                <span className="text-[10px] text-slate-400">
                  {item.calories} kcal ({item.defaultQty || 100}
                  {item.type === "ml" ? "ml" : item.type === "piece" ? " pc" : " g"})
                </span>
              </p>
            ))}
          </div>
        )}
      </div>

      {/* FORM */}
      <form onSubmit={addMeal} className="space-y-3">

        <input
          className="w-full p-2 rounded-xl border border-slate-700 bg-slate-900"
          value={form.foodName}
          onChange={(e) => setForm({ ...form, foodName: e.target.value })}
          placeholder="Food"
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-300">Servings</label>
            <select
              className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl"
              value={form.servings}
              onChange={(e) => setForm({ ...form, servings: Number(e.target.value) })}
            >
              {[1,2,3,4,5].map(n=> <option key={n}>{n}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-300">
              Quantity ({baseFood?.type==="ml"?"ml":baseFood?.type==="piece"?"pcs":"g"})
            </label>
            <input
              className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl"
              type="number"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity:Number(e.target.value) })}
            />
          </div>
        </div>

        {/* NUTRITION DISPLAY */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          <div className="p-2 text-center bg-slate-800 rounded">{form.calories} kcal</div>
          <div className="p-2 text-center bg-slate-800 rounded">{form.protein} g protein</div>
          <div className="p-2 text-center bg-slate-800 rounded">{form.carbs} g carbs</div>
          <div className="p-2 text-center bg-slate-800 rounded">{form.fats} g fats</div>
        </div>

        <select
          className="w-full p-2 rounded-xl bg-slate-900 border border-slate-700"
          value={form.mealType}
          onChange={(e) => setForm({ ...form, mealType: e.target.value })}
        >
          <option>Breakfast</option><option>Lunch</option>
          <option>Snack</option><option>Dinner</option>
        </select>

        <button className="w-full py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-xl font-bold text-slate-900">
          Save Meal
        </button>
      </form>
    </div>
  );
}
