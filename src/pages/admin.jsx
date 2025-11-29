import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FoodDatabase } from "../data/foods.js";

export default function Admin() {
  const navigate = useNavigate();
  const STORAGE_KEY = "nutri_foodBank";

  const [foods, setFoods] = useState([...FoodDatabase]); 
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
  });

  // Load previously added foods
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (saved.length > 0) setFoods([...FoodDatabase, ...saved]);
  }, []);

  const save = (data) => {
    const extras = data.filter(f => !FoodDatabase.some(fd => fd.name.toLowerCase() === f.name.toLowerCase()));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(extras));
    setFoods(data);
  };

  const autoFill = (food) => {
    setForm(food);
    setSearch("");
  };

  // 🔥 Add or Update food
  const addFood = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Enter food name");

    const exists = foods.find(f => f.name.toLowerCase() === form.name.toLowerCase());

    if (exists) {
      const updated = foods.map(f =>
        f.name.toLowerCase() === form.name.toLowerCase()
          ? { ...f, ...form }
          : f
      );
      save(updated);
      alert("Food Updated Successfully");
    } else {
      const newItem = { id: crypto.randomUUID(), ...form };
      save([...foods, newItem]);
      alert("Food Added");
    }

    setForm({ name:"", calories:"", protein:"", carbs:"", fats:"" });
  };

  const deleteFood = (name) => {
    const updated = foods.filter(f => f.name !== name);
    save(updated);
  };

  const logoutAdmin = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 text-transparent bg-clip-text">
          Admin Dashboard
        </h1>
        <button
          onClick={logoutAdmin}
          className="px-4 py-2 rounded-xl border border-red-500/60 text-red-400 hover:bg-red-500/10 text-sm"
        >
          Logout Admin
        </button>
      </div>

      {/* Search + Auto suggestions */}
      <div className="p-5 rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">

        <input
          placeholder="Search food (idli, dosa, milk...)"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="w-full p-2 rounded-xl bg-slate-900 border border-slate-700"
        />

        {search && (
          <div className="max-h-48 overflow-y-auto bg-slate-950/80 border p-2 rounded-xl text-sm">
            {foods.filter(f => f.name.toLowerCase().includes(search.toLowerCase()))
              .map((item,i)=>(
                <p key={i} onClick={()=>autoFill(item)}
                  className="p-2 rounded cursor-pointer hover:bg-emerald-500/20">
                  {item.name}
                </p>
              ))}
          </div>
        )}

        {/* Add / update food */}
        <form onSubmit={addFood} className="grid gap-2 md:grid-cols-5">
          {["name","calories","protein","carbs","fats"].map(k=>(
            <input key={k} name={k} value={form[k]}
              onChange={(e)=>setForm({...form,[k]:e.target.value})}
              placeholder={k.toUpperCase()}
              className="p-2 rounded-xl border border-slate-700 bg-slate-900"
            />
          ))}

          <button type="submit"
            className="bg-gradient-to-r from-emerald-400 to-cyan-400 font-bold rounded-xl px-3 py-2 text-black">
            Save
          </button>
        </form>
      </div>

      {/* Display list */}
      <div className="rounded-3xl p-5 border border-slate-800 bg-slate-900/40">
        {foods.map((f,i)=>(
          <div key={i} className="flex justify-between bg-slate-950/50 border p-2 rounded-xl text-sm">
            <span>{f.name}</span>
            <button onClick={()=>deleteFood(f.name)}
              className="text-red-400 border border-red-500/60 px-2 rounded hover:bg-red-500/10">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
