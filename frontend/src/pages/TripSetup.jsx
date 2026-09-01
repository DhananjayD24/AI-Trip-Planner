import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import LocationCard from "../components/trip-setup/LocationCard";
import DaysSelector from "../components/trip-setup/DaysSelector";
import ErrorModal from "../components/trip-setup/ErrorModal";

const roadPath = `M 25 220
  C 130 125, 210 110, 330 185
  C 450 260, 525 275, 635 180
  C 750 80, 840 75, 950 155
  C 1050 225, 1120 205, 1175 70`;

function TripSetup() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(2);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);

  function openErrorModal(message) {
    setError(message);
    setShowErrorModal(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanFrom = from.trim();
    const cleanDestination = destination.trim();

    if (!cleanFrom || !cleanDestination) {
      openErrorModal("Please enter your starting location and destination.");
      return;
    }

    if (cleanFrom === cleanDestination) {
      openErrorModal("Start and destination cannot be the same place.");
      return;
    }

    if (!Number.isInteger(days) || days < 1 || days > 30) {
      openErrorModal(
        "Please choose a valid trip length between 1 and 30 days.",
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/trips/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: cleanFrom,
            destination: cleanDestination,
            days: Number(days),
            description: description.trim(),
          }),
        }
      );
      
      // Read as text first so an empty/non-JSON response doesn't crash
      const responseText = await response.text();
      
      let data = null;
      
      if (responseText.trim()) {
        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Invalid JSON from server:", responseText);
      
          throw new Error(
            "The server returned an invalid response. Please try again."
          );
        }
      }
      
      // Handle HTTP errors
      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            `Failed to generate trip (${response.status})`
        );
      }
      
      // Handle empty successful response
      if (!data) {
        throw new Error(
          "The server returned an empty response. Please try again."
        );
      }
      
      // Handle backend/application-level error
      if (data.error) {
        throw new Error(data.error);
      }
      
      sessionStorage.setItem("tripPlan", JSON.stringify(data));
      navigate("/itinerary", { state: { trip: data } });
      
    } catch (error) {
      console.error("Trip generation error:", error);
      openErrorModal(
        error.message ||
          "We couldn't generate a trip for these details. Please try different locations or a valid day count.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen bg-sky-200 md:h-[100svh] md:min-h-0 md:overflow-hidden">
      {/* =====================================================
          BACKGROUND IMAGE
      ====================================================== */}

      <div
        className="
          absolute inset-0
          bg-[url('/travel-bg.jpg')]
          bg-cover
          bg-center
          bg-no-repeat
        "
      />

      {/* Soft readability overlay */}
      <div
        className="
          absolute inset-0
          bg-white/15
        "
      />

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div
        className="
          relative z-10
          mx-auto flex min-h-screen w-full max-w-[1500px]
          flex-col
          px-5 py-4
          sm:px-8 sm:py-5
          lg:px-12
          md:h-full md:min-h-0
        "
      >
        {/* ===================================================
            HERO
        ==================================================== */}

        <section
          className="
            pt-0
            text-center
            sm:pt-2
          "
        >
          <h1
            className="
              mx-auto mt-0
              max-w-4xl
              text-3xl
              font-black
              leading-[1.03]
              tracking-[-0.055em]
              text-[#17213d]
              sm:text-4xl
              md:text-5xl
            "
          >
            Where will your
            <span className="block text-blue-600">adventure take you?</span>
          </h1>
        </section>

        {/* ===================================================
            JOURNEY
        ==================================================== */}

        <form
          onSubmit={handleSubmit}
          className="
            relative
            mx-auto
            mt-3
            flex
            min-h-0
            w-full
            max-w-[1300px]
            flex-1
            flex-col
          "
        >
          {/* =================================================
              FROM
          ================================================== */}

          <LocationCard type="from" value={from} onChange={setFrom} />

          {/* =================================================
              TO
          ================================================== */}

          <LocationCard
            type="to"
            value={destination}
            onChange={setDestination}
          />

          {/* =================================================
              ROAD
          ================================================== */}

<div
  className="
    relative
    mx-1
    mt-5
    h-[200px]
    sm:h-[240px]

    md:absolute
    md:left-[4%]
    md:right-[4%]
    md:top-[55px]
    md:mx-0
    md:mt-0
    md:h-[280px]
  "
>
            <svg
              viewBox="0 0 1200 350"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              {/* White outline */}

              <path
                d={roadPath}
                fill="none"
                stroke="rgba(255,255,255,0.92)"
                strokeWidth="62"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Road */}

              <path
                d={roadPath}
                fill="none"
                stroke="#273449"
                strokeWidth="51"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Moving center line */}

              <path
                d={roadPath}
                fill="none"
                stroke="white"
                strokeWidth="4"
                strokeDasharray="18 17"
                strokeLinecap="round"
                className="[animation:roadDash_7s_linear_infinite]"
              />

              {/* The car uses the same SVG path as the road, so it stays on it at every size. */}
              <g>
                <animateMotion
                  dur="9s"
                  repeatCount="indefinite"
                  rotate="auto"
                  path={roadPath}
                />

                <ellipse
                  cx="0"
                  cy="22"
                  rx="27"
                  ry="6"
                  fill="rgba(0,0,0,0.22)"
                />

                {/* Main car body */}
                <path
                  d="
      M -30 7
      L -26 -8
      Q -24 -17 -15 -19
      L 15 -19
      Q 24 -17 26 -8
      L 30 7
      Q 31 11 27 14
      L -27 14
      Q -31 11 -30 7
      Z
    "
                  fill="#f97316"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                {/* Roof */}
                <path
                  d="
      M -18 -9
      Q -15 -17 -8 -18
      H 8
      Q 15 -17 18 -9
      Z
    "
                  fill="#ea580c"
                  stroke="white"
                  strokeWidth="2"
                />

                {/* Left windshield */}
                <path
                  d="
      M -14 -9
      Q -12 -14 -7 -15
      H -2
      V -9
      Z
    "
                  fill="#dbeafe"
                  stroke="white"
                  strokeWidth="1.5"
                />

                {/* Right windshield */}
                <path
                  d="
      M 2 -15
      H 7
      Q 12 -14 14 -9
      H 2
      Z
    "
                  fill="#dbeafe"
                  stroke="white"
                  strokeWidth="1.5"
                />

                {/* Front grille */}
                <rect
                  x="-10"
                  y="5"
                  width="20"
                  height="5"
                  rx="2.5"
                  fill="#c2410c"
                />

                {/* Headlights */}
                <rect
                  x="-24"
                  y="1"
                  width="7"
                  height="5"
                  rx="2"
                  fill="#fff7ed"
                />

                <rect x="17" y="1" width="7" height="5" rx="2" fill="#fff7ed" />

                {/* Wheels */}
                <circle
                  cx="-20"
                  cy="13"
                  r="7"
                  fill="#17213d"
                  stroke="white"
                  strokeWidth="2"
                />

                <circle
                  cx="20"
                  cy="13"
                  r="7"
                  fill="#17213d"
                  stroke="white"
                  strokeWidth="2"
                />

                {/* Wheel hubs */}
                <circle cx="-20" cy="13" r="2.5" fill="#94a3b8" />

                <circle cx="20" cy="13" r="2.5" fill="#94a3b8" />
              </g>
            </svg>

            {/* =================================================
                START PIN
            ================================================== */}

            <div
              className="
                absolute
                left-0
                top-[63%]
                -translate-x-1/2
                -translate-y-1/2
                sm:left-[1%]
              "
            >
              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-600
                  text-white
                  shadow-[0_10px_25px_rgba(37,99,235,0.4)]
                  ring-4
                  ring-white/80
                  [animation:pinFloat_2.5s_ease-in-out_infinite]
                "
              >
                <MapPin size={27} />
              </div>
            </div>

            {/* =================================================
                END PIN
            ================================================== */}

            <div
              className="
                absolute
                right-0
                top-[19%]
                translate-x-1/2
                -translate-y-1/2
                sm:right-[1%]
              "
            >
              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-orange-500
                  text-white
                  shadow-[0_10px_25px_rgba(249,115,22,0.4)]
                  ring-4
                  ring-white/80
                  [animation:pinFloat_2.5s_ease-in-out_infinite]
                "
              >
                <MapPin size={27} />
              </div>
            </div>
          </div>

          {/* =================================================
    BOTTOM CONTROLS
================================================== */}

<div
  className="
    relative
    z-40
    mx-auto
    mt-4
    flex
    w-full
    max-w-[520px]
    flex-col
    items-center
    gap-3

    md:absolute
    md:bottom-4
    md:left-1/2
    md:mt-0
    md:-translate-x-1/2
  "
>
  {/* ================================================
      TRIP DESCRIPTION
  ================================================= */}

  <div className="w-full">
    <div
      className="
        mb-1.5
        flex
        items-center
        justify-between
        px-2
      "
    >
      <label
        htmlFor="trip-description"
        className="
          text-xs
          font-extrabold
          text-[#17213d]
        "
      >
        Add Trip description
      </label>

      <span className="text-[10px] font-medium text-slate-400">
        Optional
      </span>
    </div>

    <input
      id="trip-description"
      type="text"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      placeholder="Beaches, food, nightlife, relaxed..."
      maxLength={500}
      className="
        h-11
        w-full
        rounded-2xl
        border
        border-white/80
        bg-white/80
        px-4
        text-sm
        font-medium
        text-[#17213d]
        shadow-[0_8px_25px_rgba(20,35,60,0.10)]
        backdrop-blur-xl
        outline-none
        transition

        placeholder:text-slate-400

        focus:border-blue-400
        focus:ring-2
        focus:ring-blue-100
      "
    />
  </div>

  {/* ================================================
      DAYS
  ================================================= */}

  <DaysSelector
    days={days}
    setDays={setDays}
  />

  {/* ================================================
      PLAN BUTTON
  ================================================= */}

  <button
    type="submit"
    disabled={loading}
    className="
      group
      flex
      h-11
      items-center
      justify-center
      gap-3
      rounded-full
      bg-blue-600
      px-5
      text-sm
      font-extrabold
      text-white
      shadow-[0_10px_25px_rgba(37,99,235,0.28)]
      transition-all
      duration-300

      hover:-translate-y-0.5
      hover:bg-blue-700

      active:scale-95

      disabled:cursor-not-allowed
      disabled:opacity-60
    "
  >
    {loading ? "Planning..." : "Plan My Trip"}

    <span
      className="
        flex
        h-8
        w-8
        items-center
        justify-center
        rounded-full
        bg-white/15
        transition
        group-hover:translate-x-1
      "
    >
      <ArrowRight size={17} />
    </span>
  </button>

  {/* ERROR */}

  {error && !showErrorModal && (
    <p className="text-center text-xs font-bold text-red-600">
      {error}
    </p>
  )}
</div>
        </form>
      </div>

      {showErrorModal && (
        <ErrorModal error={error} onClose={() => setShowErrorModal(false)} />
      )}
    </main>
  );
}

export default TripSetup;
