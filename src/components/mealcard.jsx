export default function MealCard({ meal }) {
  return(
    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-400/40 transition">
      <p className="text-sm text-slate-100 font-semibold">{meal.foodName}</p>
      <p className="text-[11px] text-slate-400">Qty: {meal.quantity}</p>

      <div className="grid grid-cols-4 text-[10px] mt-2 gap-1 text-slate-300">
        <span>🔥 {meal.calories} Cal</span>
        <span>🥚 {meal.protein}g</span>
        <span>🍞 {meal.carbs}g</span>
        <span>🧈 {meal.fats}g</span>
      </div>
    </div>
  );
}
