import CartLine from "./CartLine.jsx";

export default function Cart({ cart, onIncrease, onDecrease, lineRefs }) {
  if (cart.length === 0) return <p className="text-center text-gray-500">Your cart is empty</p>;

  return (
    <div>
      {cart.map((line) => (
        <CartLine
          key={line.id}
          line={line}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          lineRefs={lineRefs}
        />
      ))}
    </div>
  );
}
