export default function TextField({ label, value, onChange, ref, className = "", error }) {
  return (
    <>
      <input
        ref={ref}
        className={`w-full rounded-lg border bg-white p-3 ${error ? "border-red-500" : "border-[#ddd]"} ${className}`}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </>
  );
}
