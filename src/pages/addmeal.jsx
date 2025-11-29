import { useState, useEffect } from "react";
import { FoodDatabase } from "../data/foods";
import { getMeals, saveMeals } from "../utils/storage";

export default function AddMeal() {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState(getMeals());

  const [form, setForm] = useState({
    foodName: "",
    quantity: 100,     // grams/ml or units based on food
    servings: 1,
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
    mealType: "Breakfast",
  });

  // 🔥 store the selected base food separately
  const [baseFood, setBaseFood] = useState(null);

  // when user selects a food from list
  const handleSelectFood = (food) => {
    const qty = food.defaultQty || 100;   // from FoodDatabase (idli=1, milk=250, rice=100, etc.)

    setBaseFood(food); // remember base values for recalculation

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

  // 🧠 Whenever quantity or servings change, recalc macros from baseFood
  useEffect(() => {
    if (!baseFood) return;

    const baseQty = baseFood.defaultQty || 100; // same assumption as above
    const factor = (form.quantity * form.servings) / baseQty;

    setForm((prev) => ({
      ...prev,
      calories: (baseFood.calories * factor).toFixed(1),
      protein:  (baseFood.protein  * factor).toFixed(1),
      carbs:    (baseFood.carbs    * factor).toFixed(1),
      fats:     (baseFood.fats     * factor).toFixed(1),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.quantity, form.servings, baseFood]);

  const addMeal = (e) => {
    e.preventDefault();
    if (!form.foodName.trim()) {
      alert("Enter meal name");
      return;
    }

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
      quantity: 100,
      servings: 1,
      calories: "",
      protein: "",
      carbs: "",
      fats: "",
      mealType: "Breakfast",
    });
    setBaseFood(null);
    setSearch("");
    alert("Meal logged successfully!");
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
        Add Meal
      </h1>

      {/* Search Food */}
      <div className="space-y-2">
        <input
          className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl"
          placeholder="Search: Idli, Dosa, Rice, Milk, Banana..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <div className="max-h-48 bg-slate-950 border border-slate-700 rounded-xl p-2 text-sm overflow-y-auto">
            {FoodDatabase.filter((f) =>
              f.name.toLowerCase().includes(search.toLowerCase())
            ).map((item, i) => (
              <p
                key={i}
                onClick={() => handleSelectFood(item)}
                className="p-2 rounded cursor-pointer hover:bg-emerald-500/20"
              >
                {item.name}{" "}
                <span className="text-[10px] text-slate-400">
                  • {item.calories} kcal / {item.defaultQty || 100}
                  {item.type === "ml" ? "ml" : item.type === "piece" ? " pc" : "g"}
                </span>
              </p>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={addMeal} className="space-y-3">
        {/* Food Name */}
        <input
          className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl"
          name="foodName"
          value={form.foodName}
          onChange={(e) => setForm({ ...form, foodName: e.target.value })}
          placeholder="Food Name"
        />

        {/* Servings + Quantity */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-300">Servings</label>
            <select
              className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl"
              value={form.servings}
              onChange={(e) =>
                setForm({ ...form, servings: Number(e.target.value) })
              }
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-300">
              Quantity ({baseFood?.type === "ml"
                ? "ml"
                : baseFood?.type === "piece"
                ? "pieces"
                : "grams"}
              )
            </label>
            <input
              className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl"
              type="number"
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: Number(e.target.value) })
              }
            />
          </div>
        </div>

        {/* Auto-calculated macros */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          <div className="p-2 rounded bg-slate-800 text-center">
            {form.calories || 0} kcal
          </div>
          <div className="p-2 rounded bg-slate-800 text-center">
            {form.protein || 0} g Protein
          </div>
          <div className="p-2 rounded bg-slate-800 text-center">
            {form.carbs || 0} g Carbs
          </div>
          <div className="p-2 rounded bg-slate-800 text-center">
            {form.fats || 0} g Fats
          </div>
        </div>

        {/* Meal type */}
        <div>
          <label className="text-xs text-slate-300">Meal Type</label>
          <select
            className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl"
            value={form.mealType}
            onChange={(e) => setForm({ ...form, mealType: e.target.value })}
          >
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Snack</option>
            <option>Dinner</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 text-black font-bold"
        >
          Save Meal
        </button>
      </form>
    </div>
  );
}
