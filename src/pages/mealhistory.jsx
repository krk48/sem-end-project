import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getMeals, saveMeals } from "../utils/storage";

export default function MealHistory() {
  const [meals, setMeals] = useState([]);
  const [editData, setEditData] = useState(null);   // Popup editor
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => setMeals(getMeals()), []);

  /* ────────── DELETE ───────────*/
  const deleteMeal = (id) => {
    const updated = meals.filter((m) => m.id !== id);
    setMeals(updated);
    saveMeals(updated);
    setConfirmDelete(null);
  };

  /* ────────── SAVE EDIT ───────────*/
  const saveEdit = () => {
    const updated = meals.map((m) => (m.id === editData.id ? editData : m));
    setMeals(updated);
    saveMeals(updated);
    setEditData(null);
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <motion.div initial={{ opacity:0,y:-5 }} animate={{ opacity:1,y:0 }}>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          Meal History & Editing
        </h1>
        <p className="text-xs text-slate-400">View, edit, export or delete meals</p>
      </motion.div>

      {meals.length === 0 ? (
        <p className="text-xs text-slate-500">No meal entries yet.</p>
      ) : (
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 overflow-hidden shadow-xl">

            <table className="min-w-full text-[11px]">
              <thead className="bg-slate-900 text-slate-300">
                <tr>
                  <th className="p-3 text-left">Food</th>
                  <th className="p-3 text-left">Meal</th>
                  <th className="p-3 text-left">Qty</th>
                  <th className="p-3 text-left">kcal</th>
                  <th className="p-3 text-left">P</th>
                  <th className="p-3 text-left">C</th>
                  <th className="p-3 text-left">F</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {meals.map((m,i)=>(
                  <motion.tr
                    key={m.id}
                    initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:i*0.05 }}
                    className="border-t border-slate-800/60 hover:bg-slate-900/70"
                  >
                    <td className="p-2">{m.foodName}</td>
                    <td className="p-2">{m.mealType}</td>
                    <td className="p-2">{m.quantity} g</td>
                    <td className="p-2">{m.calories}</td>
                    <td className="p-2">{m.protein}</td>
                    <td className="p-2">{m.carbs}</td>
                    <td className="p-2">{m.fats}</td>

                    <td className="p-2 text-right space-x-2">
                      <button
                        onClick={() => setEditData(m)}
                        className="border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 px-3 py-1 rounded-md"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => setConfirmDelete(m)}
                        className="border border-red-500/40 text-red-300 hover:bg-red-500/10 px-3 py-1 rounded-md"
                      >
                        Delete
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/*───────────────────────────────
        EDIT POPUP FORM
      ───────────────────────────────*/}
      <AnimatePresence>
      {editData && (
        <motion.div 
          initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <motion.div 
            initial={{ scale:0.8 }} animate={{ scale:1 }} exit={{ scale:0.8 }}
            className="bg-slate-950/90 p-5 rounded-2xl border border-slate-800 w-[350px] space-y-3"
          >
            <h2 className="text-sm font-semibold text-emerald-300">Edit Meal</h2>

            {["foodName","mealType","quantity","calories","protein","carbs","fats"].map(f=>(
              <input
                key={f}
                name={f}
                value={editData[f]}
                onChange={(e)=>setEditData({...editData,[f]:e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded-md px-2 py-1 text-xs text-slate-200"
              />
            ))}

            <div className="flex justify-between">
              <button 
                onClick={saveEdit}
                className="px-3 py-1 rounded-md bg-emerald-400 text-slate-950 text-xs font-bold"
              >Save</button>

              <button 
                onClick={()=>setEditData(null)}
                className="px-3 py-1 rounded-md border border-slate-600 text-slate-300 text-xs"
              >Cancel</button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>


      {/*───────────────────────────────
        DELETE CONFIRM POPUP
      ───────────────────────────────*/}
      <AnimatePresence>
      {confirmDelete && (
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <motion.div initial={{ scale:0.8 }} animate={{ scale:1 }} exit={{ scale:0.8 }}
            className="bg-slate-950/90 p-6 rounded-xl border border-red-600/30 text-center space-y-3 w-[320px]"
          >
            <p className="text-xs text-slate-300">
              Delete <b>{confirmDelete.foodName}</b> ?
            </p>

            <div className="flex justify-center gap-3">
              <button 
                onClick={()=>deleteMeal(confirmDelete.id)}
                className="bg-red-500 px-3 py-1 text-xs rounded-md text-white"
              >Delete</button>

              <button 
                onClick={()=>setConfirmDelete(null)}
                className="border border-slate-500 px-3 py-1 text-xs rounded-md text-slate-300"
              >Cancel</button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

    </div>
  );
}
