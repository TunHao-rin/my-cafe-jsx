export default function TextField({ label, value, onChange, ref, className = "input", error }) {
  return (
    <>
      <input
        ref={ref}
        className={className}
        style={error ? { borderColor: "red" } : undefined}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p style={{ color: "red", fontSize: "0.85rem", margin: "2px 0" }}>{error}</p>}
    </>
  );
}