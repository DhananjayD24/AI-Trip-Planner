import {
    DndContext,
    closestCenter,
  } from "@dnd-kit/core";
  
  import {
    SortableContext,
    verticalListSortingStrategy,
  } from "@dnd-kit/sortable";
  
  import { IndianRupee } from "lucide-react";
  
  import SortableItem from "./SortableItem";
  
  function ItineraryList({
    currentDay,
    dayCost,
    sensors,
    handleDragEnd,
    deleteItem,
    setEditingItem,
  }) {
    return (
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
  
        {/* DRAG & DROP */}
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
    );
  }
  
  export default ItineraryList;