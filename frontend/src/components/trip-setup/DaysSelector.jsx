import { Minus, Plus } from "lucide-react";

function DaysSelector({ days, setDays }) {
  return (
    <div
      className="
        w-[280px]
        rounded-[25px]
        border
        border-white/80
        bg-white/70
        px-5
        py-4
        shadow-[0_15px_50px_rgba(20,35,60,0.16)]
        backdrop-blur-xl
        sm:w-[350px]
      "
    >
      <div
        className="
          mb-3
          text-center
          text-sm
          font-extrabold
          text-[#17213d]
        "
      >
        How many days?
      </div>

      <div
        className="
          flex
          items-center
          justify-between
        "
      >
        <button
          type="button"
          onClick={() => setDays(Math.max(1, days - 1))}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-white/90
            text-blue-600
            shadow-md
            transition
            hover:scale-110
            hover:bg-blue-600
            hover:text-white
            active:scale-95
          "
        >
          <Minus size={18} />
        </button>

        <div className="flex items-baseline gap-2">
          <span
            className="
              text-4xl
              font-black
              text-[#17213d]
            "
          >
            {days}
          </span>

          <span
            className="
              text-sm
              font-semibold
              text-slate-400
            "
          >
            {days === 1 ? "Day" : "Days"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setDays(Math.min(30, days + 1))}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-white/90
            text-blue-600
            shadow-md
            transition
            hover:scale-110
            hover:bg-blue-600
            hover:text-white
            active:scale-95
          "
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}

export default DaysSelector;