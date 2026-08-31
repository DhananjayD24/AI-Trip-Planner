import { MapPin, Pencil } from "lucide-react";

function LocationCard({
  type,
  value,
  onChange,
}) {
  const isFrom = type === "from";

  return (
    <div
      className={`
        relative
        z-30
        w-full
        ${
          isFrom
            ? "md:absolute md:left-0 md:top-[285px] lg:left-2"
            : "mt-3 md:absolute md:right-0 md:top-[-30px] md:mt-0 lg:right-2"
        }
        md:w-[250px]
        lg:w-[280px]
      `}
    >
      <div
        className="
          rounded-[24px]
          border
          border-white/70
          bg-white/70
          p-4
          shadow-[0_15px_45px_rgba(30,50,80,0.16)]
          backdrop-blur-xl
          transition
          duration-300
          hover:-translate-y-1
          hover:bg-white/85
          sm:p-5
        "
      >
        <div
          className="
            mb-2
            flex
            items-center
            gap-2
            text-[10px]
            font-extrabold
            tracking-[0.18em]
            text-slate-500
          "
        >
          <span
            className={`
              h-2
              w-2
              rounded-full
              ${isFrom ? "bg-blue-600" : "bg-orange-500"}
            `}
          />

          {isFrom ? "FROM" : "TO"}
        </div>

        <div className="flex items-center gap-2">
          <MapPin
            size={25}
            className={`
              shrink-0
              ${isFrom ? "text-blue-600" : "text-orange-500"}
            `}
          />

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              isFrom
                ? "Starting location"
                : "Where are you going?"
            }
            required
            className="
              min-w-0
              flex-1
              border-none
              bg-transparent
              text-base
              font-bold
              text-[#17213d]
              outline-none
              placeholder:text-slate-400
            "
          />

          <Pencil
            size={16}
            className="shrink-0 text-slate-400"
          />
        </div>
      </div>
    </div>
  );
}

export default LocationCard;