import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Minus,
  Plus,
  ArrowRight,
  Pencil,
} from "lucide-react";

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
      openErrorModal("Please choose a valid trip length between 1 and 30 days.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setShowErrorModal(false);

      const response = await fetch(
        "http://localhost:5000/api/trips/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: cleanFrom,
            destination: cleanDestination,
            days: Number(days),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to generate trip",
        );
      }

      if (data.error) {
        openErrorModal(data.error);
        return;
      }

      sessionStorage.setItem("tripPlan", JSON.stringify(data));
      navigate("/itinerary", { state: { trip: data } });
    } catch (error) {
      console.error("Trip generation error:", error);
      openErrorModal(
        error.message || "We couldn't generate a trip for these details. Please try different locations or a valid day count.",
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

          <div
            className="
              relative
              z-30
              w-full
              md:absolute
              md:left-0
              md:top-[285px]
              md:w-[250px]
              lg:left-2
              lg:w-[280px]
            "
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
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                FROM
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={25} className="shrink-0 text-blue-600" />

                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Starting location"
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

                <Pencil size={16} className="shrink-0 text-slate-400" />
              </div>
            </div>
          </div>

          {/* =================================================
              TO
          ================================================== */}

          <div
            className="
              relative
              mt-3
              z-30
              w-full
              md:absolute
              md:right-0
              md:top-[-30px]
              md:mt-0
              md:w-[250px]
              lg:right-2
              lg:w-[280px]
            "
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
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                TO
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={25} className="shrink-0 text-orange-500" />

                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where are you going?"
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

                <Pencil size={16} className="shrink-0 text-slate-400" />
              </div>
            </div>
          </div>

          {/* =================================================
              ROAD
          ================================================== */}

          <div
            className="
              relative
              mx-1
              mt-5
              h-[220px]
              sm:h-[280px]
              md:absolute
              md:left-[2%]
              md:right-[2%]
              md:top-[35px]
              md:mx-0
              md:mt-0
              md:h-[min(370px,46vh)]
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
              mt-1
              z-40
              flex
              w-full
              flex-col
              items-center
              md:absolute
              md:bottom-3
              md:left-1/2
              md:mt-0
              md:-translate-x-1/2
            "
          >
            {/* DAYS */}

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

            {/* BUTTON */}

            <button
  type="submit"
  disabled={loading}
  className="
    group
    mt-3
    flex
    items-center
    gap-4
    rounded-full
    bg-blue-600
    py-3
    pl-6
    pr-3
    text-sm
    font-extrabold
    text-white
    shadow-[0_12px_30px_rgba(37,99,235,0.4)]
    transition-all
    duration-300
    hover:-translate-y-1
    hover:bg-blue-700
    active:scale-95
    disabled:cursor-not-allowed
    disabled:opacity-60
    sm:text-base
  "
>
  {loading ? "Planning your trip..." : "Let's Plan My Trip"}

  <span
    className="
      flex
      h-9
      w-9
      items-center
      justify-center
      rounded-full
      bg-white/15
      transition
      group-hover:translate-x-1
    "
  >
    <ArrowRight size={19} />
  </span>
</button>
{error && !showErrorModal && (
  <p className="mt-2 text-center text-xs font-bold text-red-600">
    {error}
  </p>
)}
          </div>
        </form>
      </div>

      {showErrorModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-[28px] border border-red-100 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.24)]">
<div className="flex items-start justify-between gap-4">
  <div>
    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-red-500">
      Trip issue
    </p>
    <h3 className="mt-2 text-xl font-black text-[#17213d]">
      Something needs attention
    </h3>
  </div>

  <button
    type="button"
    onClick={() => setShowErrorModal(false)}
    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
    aria-label="Close error dialog"
  >
    ×
  </button>
</div>

<p className="mt-4 text-sm leading-6 text-slate-600">
  {error}
</p>

<div className="mt-6 flex justify-end">
  <button
    type="button"
    onClick={() => setShowErrorModal(false)}
    className="rounded-full bg-red-500 px-4 py-2 text-sm font-extrabold text-white shadow-md transition hover:bg-red-600"
  >
    Okay
  </button>
</div>
          </div>
        </div>
      )}
    </main>
  );
}

export default TripSetup;
