import { useState } from "react";
import { IndianRupee, X, Save } from "lucide-react";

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
              onChange={(e) =>
                change("title", e.target.value)
              }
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
              onChange={(e) =>
                change(
                  "duration",
                  Number(e.target.value)
                )
              }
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
                onChange={(e) =>
                  change(
                    "cost",
                    Number(e.target.value)
                  )
                }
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

export default EditItemModal;