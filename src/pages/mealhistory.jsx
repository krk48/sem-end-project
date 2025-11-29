import { useEffect, useState } from "react";
import { getMeals, saveMeals } from "../utils/storage";

export default function MealHistory() {
  const [meals, setMeals] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    foodName: "",
    mealType: "",
    quantity: "",
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
  });

  useEffect(() => {
    setMeals(getMeals());
  }, []);

  const handleDelete = (id) => {
    const updated = meals.filter((m) => m.id !== id);
    setMeals(updated);
    saveMeals(updated);
  };

  const startEdit = (meal) => {
    setEditingId(meal.id);
    setEditForm(meal);
  };

  const handleEditChange = (e) => {
    setEditForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const saveEdit = () => {
    const updated = meals.map((m) =>
      m.id === editingId ? { ...editForm, id: editingId } : m
    );
    setMeals(updated);
    saveMeals(updated);
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
          Meal History
        </h1>
        <p className="text-xs text-slate-400">
          Review, edit, or delete logged meals. This powers CRUD for the system.
        </p>
      </div>

      {meals.length === 0 ? (
        <p className="text-xs text-slate-500">
          No meals logged yet. Add meals to see history here.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-950/70 shadow-soft">
          <table className="min-w-full text-xs">
            <thead className="bg-slate-900/80 text-slate-300">
              <tr>
                <th className="px-3 py-2 text-left">Food</th>
                <th className="px-3 py-2 text-left">Meal</th>
                <th className="px-3 py-2 text-left">Qty (g)</th>
                <th className="px-3 py-2 text-left">kcal</th>
                <th className="px-3 py-2 text-left">P (g)</th>
                <th className="px-3 py-2 text-left">C (g)</th>
                <th className="px-3 py-2 text-left">F (g)</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {meals.map((m) => {
                const isEditing = editingId === m.id;
                return (
                  <tr
                    key={m.id}
                    className="border-t border-slate-800/80 hover:bg-slate-900/80"
                  >
                    <td className="px-3 py-2">
                      {isEditing ? (
                        <input
                          name="foodName"
                          value={editForm.foodName}
                          onChange={handleEditChange}
                          className="w-full rounded-md bg-slate-900 border border-slate-700 px-2 py-1"
                        />
                      ) : (
                        m.foodName
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {isEditing ? (
                        <select
                          name="mealType"
                          value={editForm.mealType}
                          onChange={handleEditChange}
                          className="w-full rounded-md bg-slate-900 border border-slate-700 px-2 py-1"
                        >
                          <option>Breakfast</option>
                          <option>Lunch</option>
                          <option>Snack</option>
                          <option>Dinner</option>
                        </select>
                      ) : (
                        m.mealType
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {isEditing ? (
                        <input
                          type="number"
                          name="quantity"
                          value={editForm.quantity}
                          onChange={handleEditChange}
                          className="w-20 rounded-md bg-slate-900 border border-slate-700 px-2 py-1"
                        />
                      ) : (
                        m.quantity
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {isEditing ? (
                        <input
                          type="number"
                          name="calories"
                          value={editForm.calories}
                          onChange={handleEditChange}
                          className="w-20 rounded-md bg-slate-900 border border-slate-700 px-2 py-1"
                        />
                      ) : (
                        m.calories || "-"
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {isEditing ? (
                        <input
                          type="number"
                          name="protein"
                          value={editForm.protein}
                          onChange={handleEditChange}
                          className="w-20 rounded-md bg-slate-900 border border-slate-700 px-2 py-1"
                        />
                      ) : (
                        m.protein || "-"
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {isEditing ? (
                        <input
                          type="number"
                          name="carbs"
                          value={editForm.carbs}
                          onChange={handleEditChange}
                          className="w-20 rounded-md bg-slate-900 border border-slate-700 px-2 py-1"
                        />
                      ) : (
                        m.carbs || "-"
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {isEditing ? (
                        <input
                          type="number"
                          name="fats"
                          value={editForm.fats}
                          onChange={handleEditChange}
                          className="w-20 rounded-md bg-slate-900 border border-slate-700 px-2 py-1"
                        />
                      ) : (
                        m.fats || "-"
                      )}
                    </td>
                    <td className="px-3 py-2 text-right">
                      {isEditing ? (
                        <div className="space-x-2">
                          <button
                            onClick={saveEdit}
                            className="rounded-full bg-emerald-500/90 px-3 py-1 text-[11px] font-semibold text-slate-950 hover:bg-emerald-400"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="rounded-full border border-slate-600 px-3 py-1 text-[11px] text-slate-300 hover:bg-slate-800/80"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="space-x-2">
                          <button
                            onClick={() => startEdit(m)}
                            className="rounded-full border border-slate-600 px-3 py-1 text-[11px] text-slate-200 hover:border-emerald-400 hover:text-emerald-300"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(m.id)}
                            className="rounded-full border border-red-500/60 px-3 py-1 text-[11px] text-red-300 hover:bg-red-500/10"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
