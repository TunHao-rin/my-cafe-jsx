import { useEffect, useRef } from "react";
import TextField from "./TextField.jsx";

export default function MenuFilters({
  categories, activeCategory, search, sort,
  onCategoryChange, onSearchChange, onSortChange,
}) {
  const searchInputRef = useRef(null);

  useEffect(() => {
    function onKeyDown(e) {
      const tag = document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "/") {
        e.preventDefault();
        searchInputRef.current.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="mb-3 flex flex-wrap gap-2">
      {categories.map((c) => (
        <button
          key={c}
          className={
            c === activeCategory
              ? "cursor-pointer rounded-full border border-[#357ca0] bg-[#357ca0] px-4 py-3 text-white sm:px-[22px]"
              : "cursor-pointer rounded-full border border-[#ddd] bg-white px-4 py-3 sm:px-[22px]"
          }
          onClick={() => onCategoryChange(c)}
        >
          {c}
        </button>
      ))}
      <TextField
        className="sm:w-auto sm:min-w-[200px] sm:flex-1"
        label="Search menu…"
        value={search}
        onChange={onSearchChange}
        ref={searchInputRef}
      />
      <select
        className="w-full rounded-lg border border-[#ddd] bg-white p-3 sm:w-40"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="default">Sort: default</option>
        <option value="low">Price: low to high</option>
      </select>
    </div>
  );
}
