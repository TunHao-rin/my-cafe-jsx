import OrderTracker from "./OrderTracker.jsx";

export default function SuccessMessage({ order, onNewOrder }) {
  return (
    <div className="text-center">
      <div className="text-4xl">✅</div>
      <h3 className="my-4 text-lg font-bold">Order placed!</h3>
      <p className="my-4">Thanks {order.name}. {order.count} item(s), ${order.total.toFixed(2)}.</p>
      <OrderTracker orderId={order.number} />
      <button
        className="w-full cursor-pointer rounded-lg bg-[#357ca0] p-3.5 text-white"
        onClick={onNewOrder}
      >
        New order
      </button>
    </div>
  );
}
