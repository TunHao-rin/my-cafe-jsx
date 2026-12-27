import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

export default function TextField({ label, value, onChange, ref, className = "", error }) {
  const { theme } = useTheme();
  const c = themeClasses[theme];

  return (
    <>
      <input
        ref={ref}
        className={`w-full rounded-lg border p-3 ${error ? "border-red-500" : c.border} ${c.input} ${className}`}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </>
  );
}
