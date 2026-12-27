import { createContext, useCallback, useContext, useMemo, useState } from "react";

const ThemeContext = createContext({ theme: "light", toggleTheme: () => {} });

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  // React 19: <ThemeContext value={value}>   React 18: <ThemeContext.Provider value={value}>
  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export const useTheme = () => useContext(ThemeContext);

// Always-dark section: a nested provider overrides the value for this subtree only
export function DarkZone({ children }) {
  const value = useMemo(() => ({ theme: "dark", toggleTheme: () => {} }), []);
  return <ThemeContext value={value}>{children}</ThemeContext>;
}
