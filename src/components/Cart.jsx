import CartLine from "./CartLine.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

export default function Cart({ cart, onIncrease, onDecrease, lineRefs }) {
  const { theme } = useTheme();
  const c = themeClasses[theme];

  if (cart.length === 0) return <p className={`text-center ${c.muted}`}>Your cart is empty</p>;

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
