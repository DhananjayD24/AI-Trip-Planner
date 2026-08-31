import { useState, useEffect } from "react";

import { PointerSensor, useSensor, useSensors } from "@dnd-kit/core";

import { arrayMove } from "@dnd-kit/sortable";

import { useLocation, useNavigate } from "react-router-dom";

import EditItemModal from "../components/itinerary/EditItemModal";
import DaySelector from "../components/itinerary/DaySelector";
import DaysSidebar from "../components/itinerary/DaysSidebar";
import ItineraryList from "../components/itinerary/ItineraryList";
import SuggestionPanel from "../components/itinerary/SuggestionPanel";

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

        <DaySelector
          days={trip.itinerary}
          selectedDay={selectedDay}
          onSelect={setSelectedDay}
        />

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

          <DaysSidebar
            days={trip.itinerary}
            selectedDay={selectedDay}
            onSelect={setSelectedDay}
          />

          {/* =================================================
              ITINERARY
          ================================================== */}

          <ItineraryList
            currentDay={currentDay}
            dayCost={dayCost}
            sensors={sensors}
            handleDragEnd={handleDragEnd}
            deleteItem={deleteItem}
            setEditingItem={setEditingItem}
          />

          {/* =================================================
              SUGGESTIONS
          ================================================== */}

          <SuggestionPanel
            availableSuggestions={availableSuggestions}
            currentStayOptions={currentStayOptions}
            showSuggestions={showSuggestions}
            setShowSuggestions={setShowSuggestions}
            addLocation={addLocation}
          />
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

export default Itinerary;
