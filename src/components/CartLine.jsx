export default function CartLine({ line, onIncrease, onDecrease, lineRefs }) {
  return (
    <div
      className="cart-line"
      ref={(node) => {
        if (node) lineRefs.current.set(line.id, node);
        else lineRefs.current.delete(line.id);
      }}
    >
      <div>
        <strong>{line.name}</strong>
        <div className="meta">${(line.price * line.qty).toFixed(2)}</div>
      </div>
      <div className="row">
        <button className="btn ghost" onClick={() => onDecrease(line.id)}>−</button>
        <span>{line.qty}</span>
        <button className="btn ghost" onClick={() => onIncrease(line.id)}>+</button>
      </div>
    </div>
  );
}
