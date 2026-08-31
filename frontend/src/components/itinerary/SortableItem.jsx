import {
    MapPin,
    IndianRupee,
    Trash2,
    GripVertical,
    Pencil,
  } from "lucide-react";
  
  import {
    useSortable,
  } from "@dnd-kit/sortable";
  
  import {
    CSS,
  } from "@dnd-kit/utilities";
  
  import MealIcon from "./MealIcon";
  import CategoryTag from "./CategoryTag";
  import OptionList from "./OptionList";
  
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
          <div className="min-w-0 flex-1 py-4 pr-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
  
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
  
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="truncate text-sm font-black sm:text-base">
                      {item.title}
                    </h4>
  
                    {item.category && (
                      <CategoryTag category={item.category} />
                    )}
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
                            item.duration % 60
                              ? ` ${item.duration % 60} min`
                              : ""
                          }`
                        : `${item.duration} min`}
                    </span>
  
                    <span className="flex items-center gap-0.5">
                      <IndianRupee size={11} />
                      {Number(item.cost || 0).toLocaleString("en-IN")}
                    </span>
                  </div>
  
                  {item.options && (
                    <OptionList
                      label="Options"
                      options={item.options}
                    />
                  )}
  
                </div>
              </div>
  
              {/* Actions */}
              <div className="flex shrink-0 items-center gap-1">
  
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
  
  export default SortableItem;