import Panel from "./Panel.jsx";

export default function OrderHistory({ orders }) {
  return (
    <Panel title="Order history">
      {orders.length === 0 && <p className="text-center text-gray-500">No orders yet</p>}
      {orders.map((o) => (
        <div key={o.id} className="flex items-center justify-between border-b border-[#eee] py-2">
          <span>
            #{o.number} · {o.name} · {o.count} item(s) · <strong>${o.total.toFixed(2)}</strong> · {o.time}
          </span>
        </div>
      ))}
    </Panel>
  );
}
