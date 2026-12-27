import { useEffect, useRef } from "react";
import TextField from "./TextField.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

export default function MenuFilters({
  categories, activeCategory, search, sort, onlyFavorites,
  onCategoryChange, onSearchChange, onSortChange, onOnlyFavoritesChange,
}) {
  const searchInputRef = useRef(null);
  const { theme } = useTheme();
  const c = themeClasses[theme];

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
    <div className="mb-3">
      <div className="mb-2 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            className={
              cat === activeCategory
                ? "cursor-pointer rounded-full border border-[#357ca0] bg-[#357ca0] px-4 py-3 text-white sm:px-[22px]"
                : `cursor-pointer rounded-full border px-4 py-3 sm:px-[22px] ${c.border} ${c.chip}`
            }
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
        <TextField
          className="sm:w-auto sm:min-w-[200px] sm:flex-1"
          label="Search menu… (press /)"
          value={search}
          onChange={onSearchChange}
          ref={searchInputRef}
        />
        <select
          className={`w-full rounded-lg border p-3 sm:w-40 ${c.border} ${c.input}`}
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="default">Sort: default</option>
          <option value="low">Price: low to high</option>
        </select>
      </div>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={onlyFavorites}
          onChange={(e) => onOnlyFavoritesChange(e.target.checked)}
        />
        Favorites only
      </label>
    </div>
  );
}
