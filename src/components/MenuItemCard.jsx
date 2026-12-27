import { useState } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

const primaryButton =
  "cursor-pointer rounded-lg bg-[#357ca0] px-3.5 py-2.5 text-white disabled:cursor-not-allowed disabled:opacity-50";

export default function MenuItemCard({ item, isFavorite, onToggleFavorite, onAddToCart, onQuickAdd, onOpenReviews }) {
  const [showDetails, setShowDetails] = useState(false);
  const { theme } = useTheme();
  const c = themeClasses[theme];

  const ghostButton = `cursor-pointer rounded-lg px-3.5 py-2.5 disabled:cursor-not-allowed disabled:opacity-50 ${c.ghost}`;

  return (
    <div
      className={`cursor-pointer rounded-[14px] border p-3 ${c.border} ${c.surface}`}
      onClick={() => setShowDetails(!showDetails)}
    >
      <div className="relative grid h-20 place-items-center rounded-lg" style={{ background: item.bg }}>
        <button
          className={`absolute left-0 top-0 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-lg ${
            isFavorite ? "text-red-500" : "text-gray-300"
          }`}
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(item); }}
        >
          ♥
        </button>
        <span className="text-[34px]">{item.emoji}</span>
        {item.soldOut && (
          <span className="absolute right-0 top-0 rounded-full bg-[#fde8e8] px-2.5 py-1 text-[11px] font-bold text-[#c0392b]">
            Sold out
          </span>
        )}
        {!item.soldOut && item.popular && (
          <span className="absolute right-0 top-0 rounded-full bg-[#fdf1cd] px-2.5 py-1 text-[11px] font-bold text-[#b45309]">
            Popular
          </span>
        )}
      </div>
      <h3 className="mb-1 mt-3 text-lg font-bold">{item.name}</h3>
      <p className={`text-sm ${c.muted}`}>${item.price.toFixed(2)} · {item.category}</p>
      <p className={`my-2 min-h-[18px] text-[13px] ${c.hint}`}>
        {showDetails ? item.desc : "Tap card for details"}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          className={primaryButton}
          disabled={item.soldOut}
          onClick={(e) => { e.stopPropagation(); onAddToCart(item); }}
        >
          {item.soldOut ? "Unavailable" : "Add"}
        </button>
        <button
          className={ghostButton}
          disabled={item.soldOut}
          onClick={(e) => { e.stopPropagation(); onQuickAdd(item); }}
        >
          +2
        </button>
        <button
          className={ghostButton}
          onClick={(e) => { e.stopPropagation(); onOpenReviews(item.id); }}
        >
          Reviews
        </button>
      </div>
    </div>
  );
}
