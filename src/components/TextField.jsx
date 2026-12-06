export default function TextField({ label, value, onChange, ref, className = "input" }) {
  return (
    <input
      ref={ref}
      className={className}
      placeholder={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
