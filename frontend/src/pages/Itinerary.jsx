import { useState, useEffect } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

import {
  MapPin,
  Clock3,
  IndianRupee,
  Trash2,
  GripVertical,
  Pencil,
  Coffee,
  Utensils,
  Moon,
  Hotel,
  Plus,
  ChevronLeft,
  ChevronRight,
  X,
  Save,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

// ============================================================
// DUMMY TRIP DATA
// ============================================================

// const initialTrip = {
//   from: "Pune",
//   destination: "Goa",
//   days: 4,

//   suggestedPlaces: [
//     {
//       id: "place-1",
//       title: "Baga Beach",
//       category: "must-visit",
//       duration: 120,
//       cost: 0,
//     },
//     {
//       id: "place-2",
//       title: "Fort Aguada",
//       category: "must-visit",
//       duration: 90,
//       cost: 50,
//     },
//     {
//       id: "place-3",
//       title: "Dona Paula",
//       category: "beautiful",
//       duration: 75,
//       cost: 0,
//     },
//     {
//       id: "place-4",
//       title: "Basilica of Bom Jesus",
//       category: "must-visit",
//       duration: 60,
//       cost: 0,
//     },
//     {
//       id: "place-5",
//       title: "Fontainhas",
//       category: "beautiful",
//       duration: 90,
//       cost: 100,
//     },
//     {
//       id: "place-6",
//       title: "Chapora Fort",
//       category: "should-visit",
//       duration: 90,
//       cost: 0,
//     },
//     {
//       id: "place-7",
//       title: "Anjuna Beach",
//       category: "should-visit",
//       duration: 120,
//       cost: 0,
//     },
//   ],

//   itinerary: [
//     {
//       id: "day-1",
//       dayNumber: 1,
//       date: "Monday",
//       items: [
//         {
//           id: "breakfast-1",
//           type: "meal",
//           mealType: "breakfast",
//           title: "Breakfast",
//           duration: 45,
//           cost: 300,
//           options: [
//             "Anna Idli",
//             "Rohit Vadewale",
//             "Cafe Tato",
//           ],
//         },
//         {
//           id: "location-1",
//           type: "location",
//           title: "Baga Beach",
//           category: "must-visit",
//           duration: 120,
//           cost: 0,
//         },
//         {
//           id: "location-2",
//           type: "location",
//           title: "Fort Aguada",
//           category: "must-visit",
//           duration: 90,
//           cost: 50,
//         },
//         {
//           id: "lunch-1",
//           type: "meal",
//           mealType: "lunch",
//           title: "Lunch",
//           duration: 60,
//           cost: 500,
//           options: [
//             "Britto's",
//             "Infantaria",
//             "Fat Fish",
//           ],
//         },
//         {
//           id: "location-3",
//           type: "location",
//           title: "Dona Paula",
//           category: "beautiful",
//           duration: 75,
//           cost: 0,
//         },
//         {
//           id: "dinner-1",
//           type: "meal",
//           mealType: "dinner",
//           title: "Dinner",
//           duration: 60,
//           cost: 600,
//           options: [
//             "Pousada By The Beach",
//             "Souza Lobo",
//             "Thalassa",
//           ],
//         },
//         {
//           id: "stay-1",
//           type: "stay",
//           title: "Night Stay",
//           location: "Calangute / Baga",
//           checkIn: "Day 1",
//           checkOut: "Day 2",
//           options: [
//             "BloomSuites Calangute",
//             "Fairfield by Marriott Anjuna",
//             "Resort Rio",
//           ],
//         },
//       ],
//     },

//     {
//       id: "day-2",
//       dayNumber: 2,
//       date: "Tuesday",
//       items: [
//         {
//           id: "breakfast-2",
//           type: "meal",
//           mealType: "breakfast",
//           title: "Breakfast",
//           duration: 45,
//           cost: 300,
//           options: [
//             "Cafe Tato",
//             "Cafe Bhonsle",
//             "Aunty Maria",
//           ],
//         },
//         {
//           id: "location-4",
//           type: "location",
//           title: "Basilica of Bom Jesus",
//           category: "must-visit",
//           duration: 60,
//           cost: 0,
//         },
//         {
//           id: "location-5",
//           type: "location",
//           title: "Fontainhas",
//           category: "beautiful",
//           duration: 90,
//           cost: 100,
//         },
//         {
//           id: "lunch-2",
//           type: "meal",
//           mealType: "lunch",
//           title: "Lunch",
//           duration: 60,
//           cost: 500,
//           options: [
//             "Viva Panjim",
//             "Ritz Classic",
//             "Kokni Kanteen",
//           ],
//         },
//         {
//           id: "dinner-2",
//           type: "meal",
//           mealType: "dinner",
//           title: "Dinner",
//           duration: 60,
//           cost: 600,
//           options: [
//             "The Fisherman's Wharf",
//             "Black Sheep Bistro",
//             "Bombil",
//           ],
//         },
//         {
//           id: "stay-2",
//           type: "stay",
//           title: "Night Stay",
//           location: "Panjim",
//           checkIn: "Day 2",
//           checkOut: "Day 3",
//           options: [
//             "Ginger Goa Panjim",
//             "WelcomHeritage Panjim Inn",
//             "Country Inn Panjim",
//           ],
//         },
//       ],
//     },

//     {
//       id: "day-3",
//       dayNumber: 3,
//       date: "Wednesday",
//       items: [
//         {
//           id: "breakfast-3",
//           type: "meal",
//           mealType: "breakfast",
//           title: "Breakfast",
//           duration: 45,
//           cost: 300,
//           options: [
//             "Artjuna Cafe",
//             "German Bakery",
//             "Baba Au Rhum",
//           ],
//         },
//         {
//           id: "location-6",
//           type: "location",
//           title: "Chapora Fort",
//           category: "should-visit",
//           duration: 90,
//           cost: 0,
//         },
//         {
//           id: "location-7",
//           type: "location",
//           title: "Anjuna Beach",
//           category: "should-visit",
//           duration: 120,
//           cost: 0,
//         },
//         {
//           id: "lunch-3",
//           type: "meal",
//           mealType: "lunch",
//           title: "Lunch",
//           duration: 60,
//           cost: 500,
//           options: [
//             "Burger Factory",
//             "Curlies",
//             "Purple Martini",
//           ],
//         },
//         {
//           id: "dinner-3",
//           type: "meal",
//           mealType: "dinner",
//           title: "Dinner",
//           duration: 60,
//           cost: 600,
//           options: [
//             "Thalassa",
//             "Titlie",
//             "Antares",
//           ],
//         },
//         {
//           id: "stay-3",
//           type: "stay",
//           title: "Night Stay",
//           location: "Anjuna / Vagator",
//           checkIn: "Day 3",
//           checkOut: "Day 4",
//           options: [
//             "The Ivy Anjuna",
//             "W Goa",
//             "Casa Vagator",
//           ],
//         },
//       ],
//     },

//     {
//       id: "day-4",
//       dayNumber: 4,
//       date: "Thursday",
//       items: [
//         {
//           id: "breakfast-4",
//           type: "meal",
//           mealType: "breakfast",
//           title: "Breakfast",
//           duration: 45,
//           cost: 300,
//           options: [
//             "Cafe Chocolatti",
//             "Mojigao",
//             "Ruta's Roadhouse",
//           ],
//         },
//         {
//           id: "location-8",
//           type: "location",
//           title: "Palolem Beach",
//           category: "must-visit",
//           duration: 150,
//           cost: 0,
//         },
//         {
//           id: "location-9",
//           type: "location",
//           title: "Cola Beach",
//           category: "beautiful",
//           duration: 120,
//           cost: 100,
//         },
//         {
//           id: "lunch-4",
//           type: "meal",
//           mealType: "lunch",
//           title: "Lunch",
//           duration: 60,
//           cost: 500,
//           options: [
//             "Vinayak Family Restaurant",
//             "Gunpowder",
//             "Mum's Kitchen",
//           ],
//         },
//         {
//           id: "stay-4",
//           type: "stay",
//           title: "Night Stay",
//           location: "Candolim / Panjim",
//           checkIn: "Day 4",
//           checkOut: "Trip end",
//           options: [
//             "Novotel Candolim",
//             "Taj Cidade de Goa",
//             "Vivanta Panaji",
//           ],
//         },
//       ],
//     },
//   ],
// };

// ============================================================
// CATEGORY INFORMATION
// ============================================================

const categoryInfo = {
  "must-visit": {
    label: "Must Visit",
    className: "bg-red-100 text-red-700 border-red-300",
  },

  beautiful: {
    label: "Beautiful",
    className: "hidden",
  },

  "should-visit": {
    label: "Should Also Visit",
    className: "hidden",
  },
};

// ============================================================
// MAIN COMPONENT
// ============================================================

function Itinerary() {
  const [trip, setTrip] = useState(null);
  const [selectedDay, setSelectedDay] = useState(0);
  const [editingItem, setEditingItem] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  useEffect(() => {
    function loadTrip() {
      try {
        setLoading(true);
        setError("");

        const routeTrip = location.state?.trip;
        if (routeTrip) {
          setTrip(routeTrip);
          return;
        }

        const storedTrip = sessionStorage.getItem("tripPlan");
        if (storedTrip) {
          const parsedTrip = JSON.parse(storedTrip);
          setTrip(parsedTrip);
          return;
        }

        navigate("/", { replace: true });
      } catch (error) {
        console.error("Trip load error:", error);
        setError("Unable to load trip plan.");
      } finally {
        setLoading(false);
      }
    }

    loadTrip();
  }, [location.state, navigate]);

  useEffect(() => {
    if (trip) {
      sessionStorage.setItem("tripPlan", JSON.stringify(trip));
    }
  }, [trip]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
  
          <p className="mt-4 text-sm font-bold text-slate-500">
            Creating your trip...
          </p>
        </div>
      </main>
    );
  }
  
  if (error || !trip) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
        <div className="rounded-2xl bg-white p-6 text-center shadow-lg">
          <p className="text-sm font-bold text-red-500">
            {error || "Trip could not be loaded."}
          </p>
        </div>
      </main>
    );
  }

  const currentDay = trip.itinerary[selectedDay];

  const currentStayOptions = currentDay.items.filter(
    (item) => item.type === "stay",
  );

  // Places already used anywhere in the trip
  const plannedPlaceTitles = new Set(
    trip.itinerary.flatMap((day) =>
      day.items
        .filter((item) => item.type === "location")
        .map((item) => item.title),
    ),
  );

  // Places still available to add
  const availableSuggestions = trip.suggestedPlaces.filter(
    (place) => !plannedPlaceTitles.has(place.title),
  );

  // ==========================================================
  // DELETE ITEM
  // ==========================================================

  function deleteItem(itemId) {
    setTrip((current) => {
      const removedItem = current.itinerary
        .flatMap((day) => day.items)
        .find((item) => item.id === itemId);

      const nextSuggestedPlaces = [...current.suggestedPlaces];

      if (
        removedItem?.type === "location" &&
        removedItem.title &&
        !nextSuggestedPlaces.some((place) => place.title === removedItem.title)
      ) {
        nextSuggestedPlaces.push({
          id: `suggested-${removedItem.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
          title: removedItem.title,
          category: removedItem.category || "beautiful",
          duration: removedItem.duration || 60,
          cost: Number(removedItem.cost || 0),
        });
      }

      return {
        ...current,

        suggestedPlaces: nextSuggestedPlaces,

        itinerary: current.itinerary.map((day, index) => {
          if (index !== selectedDay) {
            return day;
          }

          return {
            ...day,

            items: day.items.filter((item) => item.id !== itemId),
          };
        }),
      };
    });
  }

  // ==========================================================
  // DRAG END
  // ==========================================================

  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    setTrip((current) => ({
      ...current,

      itinerary: current.itinerary.map((day, index) => {
        if (index !== selectedDay) {
          return day;
        }

        const oldIndex = day.items.findIndex((item) => item.id === active.id);

        const newIndex = day.items.findIndex((item) => item.id === over.id);

        return {
          ...day,

          items: arrayMove(day.items, oldIndex, newIndex),
        };
      }),
    }));
  }

  // ==========================================================
  // ADD LOCATION
  // ==========================================================

  function addLocation(place) {
    const newItem = {
      id: `${place.id}-${Date.now()}`,
      type: "location",
      title: place.title,
      category: place.category,
      duration: place.duration,
      cost: place.cost,
    };

    setTrip((current) => ({
      ...current,

      itinerary: current.itinerary.map((day, index) => {
        if (index !== selectedDay) {
          return day;
        }

        return {
          ...day,

          items: [...day.items, newItem],
        };
      }),
    }));
  }

  // ==========================================================
  // UPDATE ITEM
  // ==========================================================

  function updateItem(updatedItem) {
    setTrip((current) => ({
      ...current,

      itinerary: current.itinerary.map((day, index) => {
        if (index !== selectedDay) {
          return day;
        }

        return {
          ...day,

          items: day.items.map((item) =>
            item.id === updatedItem.id ? updatedItem : item,
          ),
        };
      }),
    }));

    setEditingItem(null);
  }

  // ==========================================================
  // TOTAL COST
  // ==========================================================

  const dayCost = currentDay.items.reduce(
    (total, item) => total + Number(item.cost || 0),
    0,
  );

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-sky-200 text-[#17213d]">
      <div className="absolute inset-0 bg-[url('/travel-bg.jpg')] bg-cover bg-center bg-no-repeat bg-fixed scale-105 filter blur-[1px]" />
      <div className="absolute inset-0 bg-white/20" />

      

      {/* =====================================================
          MAIN
      ====================================================== */}

      <div
        className="
          relative z-10
          mx-auto
          max-w-[1500px]
          px-4
          py-5
          sm:px-6
          sm:py-7
          lg:px-8
        "
      >
        {/* Intro */}

        <div className="mb-5">
          <h2
            className="
              text-3xl
              font-black
              tracking-tight
              sm:text-4xl
            "
          >
            Your Itinerary
          </h2>

          <p
            className="
              mt-2
              text-sm
              text-slate-700
            "
          >
            Organize your trip. Drag to reorder, edit details, or remove items.
          </p>
        </div>

        {/* =================================================
            MOBILE DAY SELECTOR
        ================================================== */}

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
          {trip.itinerary.map((day, index) => (
            <button
              key={day.id}
              type="button"
              onClick={() => setSelectedDay(index)}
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

             <div className="mt-0.5 text-xs font-semibold">{day.items.length} items</div>
            </button>
          ))}
        </div>

        {/* =================================================
            WORKSPACE
        ================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-5
            lg:grid-cols-[180px_minmax(0,1fr)_320px]
          "
        >
          {/* =================================================
              DAYS SIDEBAR
          ================================================== */}

          <aside
            className="
              hidden
              lg:block
            "
          >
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
                {trip.itinerary.map((day, index) => (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => setSelectedDay(index)}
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
                    <div
                      className="
                          text-xs
                          font-bold
                          uppercase
                          opacity-75
                        "
                    >
                      Day {day.dayNumber}
                    </div>

                    <div
                      className="
                          mt-0.5
                          text-xs
                          opacity-70
                        "
                    >
                      {day.items.length} items
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* =================================================
              ITINERARY
          ================================================== */}

          <section
            className="
              min-w-0
              rounded-xl
              border
              border-slate-200
              bg-white
              p-5
              shadow-sm
              sm:p-6
            "
          >
            {/* Day header */}

            <div
              className="
                mb-6
                flex
                flex-wrap
                items-end
                justify-between
                gap-4
              "
            >
              <div>
                <h2
                  className="
                    text-3xl
                    font-black
                    tracking-tight
                  "
                >
                  Day {currentDay.dayNumber}
                </h2>

                <p
                  className="
                    mt-2
                    text-sm
                    text-slate-600
                  "
                >
                  {currentDay.items.length} activities planned
                </p>
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <div
                  className="
                    rounded-xl
                    bg-slate-50
                    px-3
                    py-2
                  "
                >
                  <div
                    className="
                      text-[9px]
                      font-bold
                      uppercase
                      text-slate-400
                    "
                  >
                    Estimated cost
                  </div>

                  <div
                    className="
                      mt-0.5
                      flex
                      items-center
                      text-sm
                      font-black
                    "
                  >
                    <IndianRupee size={13} />

                    {dayCost.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                DRAG & DROP
            ================================================== */}

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={currentDay.items.map((item) => item.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {currentDay.items.map((item) => (
                    <SortableItem
                      key={item.id}
                      item={item}
                      onDelete={deleteItem}
                      onEdit={setEditingItem}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>

            {/* Empty state */}

            {currentDay.items.length === 0 && (
              <div
                className="
                  rounded-2xl
                  border-2
                  border-dashed
                  border-slate-200
                  p-10
                  text-center
                "
              >
                <p
                  className="
                    text-sm
                    font-bold
                    text-slate-500
                  "
                >
                  No activities planned for this day.
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-slate-400
                  "
                >
                  Add a place from the suggestions.
                </p>
              </div>
            )}

            
          </section>

          {/* =================================================
              SUGGESTIONS
          ================================================== */}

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
                  onClick={() => setShowSuggestions((current) => !current)}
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
                  <div
                    className="
                      mt-4
                      space-y-3
                    "
                  >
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
                    <span className="text-[10px] font-extrabold uppercase tracking-widest">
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
                    <StayOptionCard key={stay.id} stay={stay} />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* =====================================================
          EDIT MODAL
      ====================================================== */}

      {editingItem && (
        <EditItemModal
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={updateItem}
        />
      )}

    </main>
  );
}

// ============================================================
// SORTABLE ITEM
// ============================================================

function SortableItem({ item, onDelete, onEdit }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        relative
        rounded-2xl
        border
        bg-white
        transition
        ${
          isDragging
            ? "z-20 border-blue-400 shadow-xl"
            : "border-slate-200 shadow-sm"
        }
      `}
    >
      <div className="flex items-stretch">
        {/* Drag handle */}

        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag ${item.title}`}
          className="
            flex
            w-10
            shrink-0
            cursor-grab
            items-center
            justify-center
            rounded-l-2xl
            text-slate-300
            hover:bg-slate-50
            hover:text-slate-500
            active:cursor-grabbing
          "
        >
          <GripVertical size={18} />
        </button>

        {/* Main content */}

        <div
          className="
            min-w-0
            flex-1
            py-4
            pr-3
          "
        >
          <div
            className="
              flex
              flex-wrap
              items-start
              justify-between
              gap-3
            "
          >
            <div className="flex min-w-0 items-start gap-3">
              {/* Icon */}

              <div
                className={`
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  ${
                    item.type === "meal"
                      ? "bg-orange-50 text-orange-500"
                      : "bg-blue-50 text-blue-600"
                  }
                `}
              >
                {item.type === "meal" ? (
                  <MealIcon type={item.mealType} />
                ) : (
                  <MapPin size={20} />
                )}
              </div>

              {/* Name */}

              <div className="min-w-0">
                <div
                  className="
                    flex
                    flex-wrap
                    items-center
                    gap-2
                  "
                >
                  <h4
                    className="
                      truncate
                      text-sm
                      font-black
                      sm:text-base
                    "
                  >
                    {item.title}
                  </h4>

                  {item.category && <CategoryTag category={item.category} />}
                </div>

                <div
                  className="
                    mt-1
                    flex
                    flex-wrap
                    items-center
                    gap-x-4
                    gap-y-1
                    text-[11px]
                    font-semibold
                    text-slate-400
                  "
                >
                  <span>
                    {item.duration >= 60
                      ? `${Math.floor(item.duration / 60)} hr${
                          item.duration % 60 ? ` ${item.duration % 60} min` : ""
                        }`
                      : `${item.duration} min`}
                  </span>

                  <span className="flex items-center gap-0.5">
                    <IndianRupee size={11} />

                    {Number(item.cost || 0).toLocaleString("en-IN")}
                  </span>
                </div>

                {item.options && (
                  <OptionList label="Options" options={item.options} />
                )}
              </div>
            </div>

            {/* Actions */}

            <div
              className="
                flex
                shrink-0
                items-center
                gap-1
              "
            >
              <button
                type="button"
                onClick={() => onEdit(item)}
                aria-label={`Edit ${item.title}`}
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-xl
                  text-slate-400
                  transition
                  hover:bg-blue-50
                  hover:text-blue-600
                "
              >
                <Pencil size={16} />
              </button>

              <button
                type="button"
                onClick={() => onDelete(item.id)}
                aria-label={`Delete ${item.title}`}
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-xl
                  text-slate-400
                  transition
                  hover:bg-red-50
                  hover:text-red-500
                "
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MEAL ICON
// ============================================================

function MealIcon({ type }) {
  if (type === "breakfast") {
    return <Coffee size={20} />;
  }

  if (type === "lunch") {
    return <Utensils size={20} />;
  }

  return <Moon size={20} />;
}

// ============================================================
// CATEGORY TAG
// ============================================================

function CategoryTag({ category }) {
  if (category !== "must-visit") return null;

  return (
    <span
      className={`
        rounded-full
        border
        px-2
        py-0.5
        text-[8px]
        font-extrabold
        uppercase
        tracking-wide
        bg-red-100 text-red-700 border-red-300
      `}
    >
      Must Visit
    </span>
  );
}

// ============================================================
// OPTION LIST
// ============================================================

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

function formatStayTiming(value) {
  if (!value) {
    return "—";
  }

  const text = String(value).trim();
  const dayMatch = text.match(/day\s*(\d+)/i);
  const timeMatch = text.match(/(\d{1,2}(?::\d{2})?\s*(?:AM|PM|am|pm))/i);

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

      <OptionList label="Hotel options" options={stay.options} />
    </div>
  );
}

// ============================================================
// SUGGESTION CARD
// ============================================================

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
      <div
        className="
          flex
          items-start
          justify-between
          gap-2
        "
      >
        <div className="min-w-0">
          <h4
            className="
              text-sm
              font-black
              text-[#17213d]
            "
          >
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

// ============================================================
// EDIT MODAL
// ============================================================

function EditItemModal({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    ...item,
  });

  function change(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-slate-900/40
        p-4
        backdrop-blur-sm
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-[28px]
          bg-white
          p-5
          shadow-2xl
          sm:p-6
        "
      >
        {/* Header */}

        <div
          className="
            flex
            items-start
            justify-between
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
              Edit activity
            </div>

            <h3
              className="
                mt-1
                text-xl
                font-black
              "
            >
              Modify your plan
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-slate-100
              text-slate-500
            "
          >
            <X size={17} />
          </button>
        </div>

        {/* Form */}

        <div className="mt-6 space-y-4">
          {/* Name */}

          <label className="block">
            <span
              className="
                mb-1.5
                block
                text-xs
                font-bold
                text-slate-500
              "
            >
              Name
            </span>

            <input
              value={form.title}
              onChange={(e) => change("title", e.target.value)}
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                px-4
                py-3
                text-sm
                font-semibold
                outline-none
                transition
                focus:border-blue-400
                focus:bg-white
              "
            />
          </label>

          <div
            className="
              grid
              grid-cols-2
              gap-3
            "
          >
            

            {/* Duration */}

            <label>
              <span
                className="
                  mb-1.5
                  block
                  text-xs
                  font-bold
                  text-slate-500
                "
              >
                Duration
              </span>

              <input
                type="number"
                min="1"
                value={form.duration}
                onChange={(e) => change("duration", Number(e.target.value))}
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-3
                  py-3
                  text-sm
                  font-semibold
                  outline-none
                  focus:border-blue-400
                  focus:bg-white
                "
              />
            </label>
          </div>

          {/* Cost */}

          <label>
            <span
              className="
                mb-1.5
                block
                text-xs
                font-bold
                text-slate-500
              "
            >
              Estimated Cost
            </span>

            <div className="relative">
              <IndianRupee
                size={15}
                className="
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-slate-400
                "
              />

              <input
                type="number"
                min="0"
                value={form.cost}
                onChange={(e) => change("cost", Number(e.target.value))}
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  py-3
                  pl-9
                  pr-3
                  text-sm
                  font-semibold
                  outline-none
                  focus:border-blue-400
                  focus:bg-white
                "
              />
            </div>
          </label>
        </div>

        {/* Actions */}

        <div
          className="
            mt-6
            flex
            gap-3
          "
        >
          <button
            type="button"
            onClick={onClose}
            className="
              flex-1
              rounded-xl
              border
              border-slate-200
              py-3
              text-sm
              font-bold
              text-slate-500
              transition
              hover:bg-slate-50
            "
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onSave(form)}
            className="
              flex
              flex-1
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-blue-600
              py-3
              text-sm
              font-extrabold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Itinerary;
