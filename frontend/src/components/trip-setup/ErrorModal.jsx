function ErrorModal({ error, onClose }) {
  return (
    <div className="fixed right-5 top-5 z-[100] w-[calc(100%-40px)] max-w-sm">
      <div
        className="
          relative
          rounded-2xl
          border
          border-red-100
          bg-white
          p-4
          shadow-[0_15px_45px_rgba(15,23,42,0.18)]
          animate-[slideIn_0.3s_ease-out]
        "
      >
        <div className="flex items-start gap-3">
          {/* Error indicator */}
          <div
            className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-red-50
              text-red-500
              font-black
            "
          >
            !
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <p
              className="
                text-[10px]
                font-extrabold
                uppercase
                tracking-[0.18em]
                text-red-500
              "
            >
              Trip issue
            </p>

            <h3
              className="
                mt-1
                text-sm
                font-black
                text-[#17213d]
              "
            >
              Something needs attention
            </h3>

            <p
              className="
                mt-1.5
                text-xs
                leading-5
                text-slate-600
              "
            >
              {error}
            </p>
          </div>

          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            className="
              flex
              h-7
              w-7
              shrink-0
              items-center
              justify-center
              rounded-full
              text-lg
              text-slate-400
              transition
              hover:bg-slate-100
              hover:text-slate-700
            "
            aria-label="Close error notification"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorModal;