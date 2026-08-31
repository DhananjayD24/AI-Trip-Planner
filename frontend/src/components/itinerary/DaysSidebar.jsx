function DaysSidebar({ days, selectedDay, onSelect }) {
    return (
      <aside className="hidden lg:block">
        <div
          className="
            sticky
            top-[100px]
            rounded-xl
            border
            border-slate-200
            bg-white
            p-3
            shadow-sm
          "
        >
          <div
            className="
              px-3
              pb-3
              pt-2
              text-[10px]
              font-extrabold
              uppercase
              tracking-widest
              text-slate-500
            "
          >
            Trip Days
          </div>
  
          <div className="space-y-1">
            {days.map((day, index) => (
              <button
                key={day.id}
                type="button"
                onClick={() => onSelect(index)}
                className={`
                  w-full
                  rounded-lg
                  px-3
                  py-2.5
                  text-left
                  transition
                  ${
                    selectedDay === index
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-slate-700 hover:bg-slate-100"
                  }
                `}
              >
                <div className="text-xs font-bold uppercase opacity-75">
                  Day {day.dayNumber}
                </div>
  
                <div className="mt-0.5 text-xs opacity-70">
                  {day.items.length} items
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>
    );
  }
  
  export default DaysSidebar;