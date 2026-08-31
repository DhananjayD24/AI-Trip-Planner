function DaySelector({ days, selectedDay, onSelect }) {
    return (
      <div
        className="
          mb-5
          flex
          gap-2
          overflow-x-auto
          pb-1
          lg:hidden
        "
      >
        {days.map((day, index) => (
          <button
            key={day.id}
            type="button"
            onClick={() => onSelect(index)}
            className={`
              min-w-[100px]
              rounded-xl
              border
              px-3
              py-2
              text-left
              transition
              ${
                selectedDay === index
                  ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }
            `}
          >
            <div className="text-xs font-bold uppercase opacity-70">
              Day {day.dayNumber}
            </div>
  
            <div className="mt-0.5 text-xs font-semibold">
              {day.items.length} items
            </div>
          </button>
        ))}
      </div>
    );
  }
  
  export default DaySelector;