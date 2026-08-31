import OptionList from "./OptionList";

function formatStayTiming(value) {
  if (!value) {
    return "—";
  }

  const text = String(value).trim();

  const dayMatch = text.match(/day\s*(\d+)/i);
  const timeMatch = text.match(
    /(\d{1,2}(?::\d{2})?\s*(?:AM|PM|am|pm))/i
  );

  if (dayMatch && timeMatch) {
    return `Day ${dayMatch[1]} • ${timeMatch[1]}`;
  }

  if (dayMatch) {
    return `Day ${dayMatch[1]}`;
  }

  if (timeMatch) {
    return timeMatch[1];
  }

  return text;
}

function StayOptionCard({ stay }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3">
      <div className="text-[9px] font-extrabold uppercase tracking-widest text-blue-600">
        Location
      </div>

      <h4 className="mt-1 text-sm font-black text-[#17213d]">
        {stay.location}
      </h4>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white px-3 py-2">
          <div className="text-[8px] font-bold uppercase text-slate-400">
            Check-in
          </div>

          <div className="mt-0.5 text-xs font-black">
            {formatStayTiming(stay.checkIn)}
          </div>
        </div>

        <div className="rounded-xl bg-white px-3 py-2">
          <div className="text-[8px] font-bold uppercase text-slate-400">
            Check-out
          </div>

          <div className="mt-0.5 text-xs font-black">
            {formatStayTiming(stay.checkOut)}
          </div>
        </div>
      </div>

      <OptionList
        label="Hotel options"
        options={stay.options}
      />
    </div>
  );
}

export default StayOptionCard;