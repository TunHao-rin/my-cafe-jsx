import { DarkZone, useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

function SpecialsBanner({ items, onAdd }) {
  const { theme } = useTheme();
  const c = themeClasses[theme];

  return (
    <section className={`mb-3 flex flex-wrap items-center gap-2 rounded-[14px] p-3 ${c.specials}`}>
      <h2 className="mr-2 font-bold">🎄 Seasonal Specials</h2>
      {items.map((item) => (
        <div key={item.id} className={`flex items-center gap-2 rounded-xl px-3 py-2 ${c.specialItem}`}>
          <span>
            {item.emoji} {item.name} · ${item.price.toFixed(2)}
          </span>
          <button
            className="cursor-pointer rounded-lg bg-[#357ca0] px-3 py-1.5 text-white disabled:cursor-not-allowed disabled:opacity-50"
            disabled={item.soldOut}
            onClick={() => onAdd(item)}
          >
            Add
          </button>
        </div>
      ))}
    </section>
  );
}

// The nested provider makes everything inside stay dark, whatever the global theme is
export default function SeasonalSpecials({ items, onAdd }) {
  return (
    <DarkZone>
      <SpecialsBanner items={items} onAdd={onAdd} />
    </DarkZone>
  );
}
