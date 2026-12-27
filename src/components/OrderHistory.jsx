import Panel from "./Panel.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

export default function OrderHistory({ orders }) {
  const { theme } = useTheme();
  const c = themeClasses[theme];

  return (
    <Panel title="Order history">
      {orders.length === 0 && <p className={`text-center ${c.muted}`}>No orders yet</p>}
      {orders.map((o) => (
        <div key={o.id} className={`flex items-center justify-between border-b py-2 ${c.divider}`}>
          <span>
            #{o.number} · {o.name} · {o.count} item(s) · <strong>${o.total.toFixed(2)}</strong> · {o.time} · placed by {o.placedBy}
          </span>
        </div>
      ))}
    </Panel>
  );
}
