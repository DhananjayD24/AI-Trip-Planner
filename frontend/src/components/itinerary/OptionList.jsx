function OptionList({ label, options }) {
    return (
      <div className="mt-3">
        <div className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
          {label}
        </div>
  
        <div className="mt-2 flex flex-wrap gap-2">
          {options.map((option) => (
            <span
              key={option}
              className="rounded-full border border-slate-100 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-600"
            >
              {option}
            </span>
          ))}
        </div>
      </div>
    );
  }
  
  export default OptionList;