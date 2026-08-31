function CategoryTag({ category }) {
    if (category !== "must-visit") return null;
  
    return (
      <span
        className="
          rounded-full
          border
          px-2
          py-0.5
          text-[8px]
          font-extrabold
          uppercase
          tracking-wide
          bg-red-100 text-red-700 border-red-300
        "
      >
        Must Visit
      </span>
    );
  }
  
  export default CategoryTag;