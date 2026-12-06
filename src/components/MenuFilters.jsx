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
    <div className="filters">
      {categories.map((c) => (
        <button
          key={c}
          className={c === activeCategory ? "chip active" : "chip"}
          onClick={() => onCategoryChange(c)}
        >
          {c}
        </button>
      ))}
      <TextField
        className="input search"
        label="Search menu…"
        value={search}
        onChange={onSearchChange}
        ref={searchInputRef}
      />
      <select className="input sort" value={sort} onChange={(e) => onSortChange(e.target.value)}>
        <option value="default">Sort: default</option>
        <option value="low">Price: low to high</option>
      </select>
    </div>
  );
}
