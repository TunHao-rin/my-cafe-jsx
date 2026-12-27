import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

export default function CartLine({ line, onIncrease, onDecrease, lineRefs }) {
  const { theme } = useTheme();
  const c = themeClasses[theme];

  const ghostButton = `cursor-pointer rounded-lg px-3.5 py-2.5 ${c.ghost}`;

  return (
    <div
      className={`flex items-center justify-between border-b py-2 ${c.divider}`}
      ref={(node) => {
        if (node) lineRefs.current.set(line.id, node);
        else lineRefs.current.delete(line.id);
      }}
    >
      <div>
        <strong>{line.name}</strong>
        <div className={`text-sm ${c.muted}`}>${(line.price * line.qty).toFixed(2)}</div>
      </div>
      <div className="flex items-center gap-2">
        <button className={ghostButton} onClick={() => onDecrease(line.id)}>−</button>
        <span>{line.qty}</span>
        <button className={ghostButton} onClick={() => onIncrease(line.id)}>+</button>
      </div>
    </div>
  );
}
