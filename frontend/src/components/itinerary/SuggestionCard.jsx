import {
    Plus,
    Clock3,
    IndianRupee,
  } from "lucide-react";
  
  import CategoryTag from "./CategoryTag";
  
  function SuggestionCard({ place, onAdd }) {
    return (
      <div
        className="
          rounded-2xl
          border
          border-slate-100
          bg-slate-50/70
          p-3
          transition
          hover:border-blue-100
          hover:bg-blue-50/40
        "
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="text-sm font-black text-[#17213d]">
              {place.title}
            </h4>
  
            <div className="mt-1">
              <CategoryTag category={place.category} />
            </div>
          </div>
  
          <button
            type="button"
            onClick={() => onAdd(place)}
            aria-label={`Add ${place.title}`}
            className="
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-white
              text-blue-600
              shadow-sm
              transition
              hover:bg-blue-600
              hover:text-white
            "
          >
            <Plus size={16} />
          </button>
        </div>
  
        <div
          className="
            mt-2
            flex
            items-center
            gap-3
            text-[10px]
            font-bold
            text-slate-400
          "
        >
          <span className="flex items-center gap-1">
            <Clock3 size={11} />
            {place.duration} min
          </span>
  
          <span className="flex items-center gap-0.5">
            <IndianRupee size={10} />
            {place.cost}
          </span>
        </div>
      </div>
    );
  }
  
  export default SuggestionCard;