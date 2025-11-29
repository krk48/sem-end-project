export default function FormInput({label,name,type="text",value,onChange,placeholder}){
  return(
    <div className="space-y-1 text-xs">
      <label className="text-slate-300">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full px-3 py-2 rounded-lg bg-slate-900/70 border border-slate-800 
                  text-sm text-slate-100 outline-none focus:border-emerald-400"
      />
    </div>
  );
}
