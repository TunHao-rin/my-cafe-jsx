import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

export default function Panel({ title, children }) {
  const { theme } = useTheme();
  const c = themeClasses[theme];

  return (
    <div className={`mb-4 rounded-[14px] border p-4 ${c.border} ${c.surface}`}>
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </div>
  );
}
