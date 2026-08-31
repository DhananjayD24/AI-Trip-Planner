import { Hotel, ChevronRight } from "lucide-react";

import SuggestionCard from "./SuggestionCard";
import StayOptionCard from "./StayOptionCard";

function SuggestionPanel({
  availableSuggestions,
  currentStayOptions,
  showSuggestions,
  setShowSuggestions,
  addLocation,
}) {
  return (
    <aside className="min-w-0">
      <div
        className="
          sticky
          top-[100px]
          space-y-4
        "
      >
        {/* Suggested places */}
        <div
          className="
            rounded-xl
            border
            border-slate-200
            bg-white
            p-4
            shadow-sm
          "
        >
          <button
            type="button"
            onClick={() =>
              setShowSuggestions((current) => !current)
            }
            className="
              flex
              w-full
              items-center
              justify-between
              text-left
            "
          >
            <div>
              <div
                className="
                  text-[10px]
                  font-extrabold
                  uppercase
                  tracking-widest
                  text-blue-600
                "
              >
                Explore
              </div>

              <h3
                className="
                  mt-1
                  text-lg
                  font-black
                "
              >
                Suggested places
              </h3>
            </div>

            <ChevronRight
              size={18}
              className={`
                transition
                ${showSuggestions ? "rotate-90" : ""}
              `}
            />
          </button>

          {showSuggestions && (
            <div className="mt-4 space-y-3">
              {availableSuggestions.map((place) => (
                <SuggestionCard
                  key={place.id}
                  place={place}
                  onAdd={addLocation}
                />
              ))}
            </div>
          )}
        </div>

        {/* Stay options */}
        <div
          className="
            rounded-xl
            border
            border-slate-200
            bg-white
            p-4
            shadow-sm
          "
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-blue-600">
              <Hotel size={18} />

              <span
                className="
                  text-[10px]
                  font-extrabold
                  uppercase
                  tracking-widest
                "
              >
                Stay
              </span>
            </div>
          </div>

          <h3
            className="
              mt-3
              text-base
              font-black
            "
          >
            Location-first hotels
          </h3>

          <div className="mt-3 space-y-3">
            {currentStayOptions.map((stay) => (
              <StayOptionCard
                key={stay.id}
                stay={stay}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default SuggestionPanel;