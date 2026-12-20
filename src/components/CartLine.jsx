const ghostButton = "cursor-pointer rounded-lg bg-[#f1f2f6] px-3.5 py-2.5";

export default function CartLine({ line, onIncrease, onDecrease, lineRefs }) {
  return (
    <div
      className="flex items-center justify-between border-b border-[#eee] py-2"
      ref={(node) => {
        if (node) lineRefs.current.set(line.id, node);
        else lineRefs.current.delete(line.id);
      }}
    >
      <div>
        <strong>{line.name}</strong>
        <div className="text-sm text-gray-500">${(line.price * line.qty).toFixed(2)}</div>
      </div>
      <div className="flex items-center gap-2">
        <button className={ghostButton} onClick={() => onDecrease(line.id)}>−</button>
        <span>{line.qty}</span>
        <button className={ghostButton} onClick={() => onIncrease(line.id)}>+</button>
      </div>
    </div>
  );
}
