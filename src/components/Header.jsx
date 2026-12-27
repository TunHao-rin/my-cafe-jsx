import { useState } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

export default function Header({ cartCount, favoritesCount }) {
  const { theme, toggleTheme } = useTheme();
  const { user, login, logout } = useAuth();
  const [signingIn, setSigningIn] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const c = themeClasses[theme];

  const pill = `cursor-pointer rounded-full border px-4 py-2.5 ${c.border} ${c.pill}`;

  function handleLogin(e) {
    e.preventDefault();
    const name = nameInput.trim();
    if (name === "") return;
    login(name);
    setSigningIn(false);
    setNameInput("");
  }

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="mr-2 text-2xl font-bold">☕ Bean &amp; Leaf</span>
        <span className={c.muted}>order ahead, skip the line</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {user === null && !signingIn && (
          <button className={pill} onClick={() => setSigningIn(true)}>
            Sign in
          </button>
        )}
        {user === null && signingIn && (
          <form className="flex items-center gap-2" onSubmit={handleLogin}>
            <input
              autoFocus
              className={`rounded-full border px-4 py-2.5 ${c.border} ${c.input}`}
              placeholder="Your name"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <button className="cursor-pointer rounded-full bg-[#357ca0] px-4 py-2.5 text-white">OK</button>
            <button type="button" className={pill} onClick={() => setSigningIn(false)}>
              Cancel
            </button>
          </form>
        )}
        {user !== null && (
          <div className={`rounded-full border px-4 py-2.5 ${c.border} ${c.pill}`}>
            Hi, {user.name} ·{" "}
            <button className="cursor-pointer font-semibold text-[#357ca0]" onClick={logout}>
              Logout
            </button>
          </div>
        )}
        <button className={pill} onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <div className={`rounded-full px-4 py-2.5 font-semibold ${c.infoPill}`}>♥ {favoritesCount}</div>
        <div className={`rounded-full px-4 py-2.5 font-semibold ${c.infoPill}`}>🛒 Cart ({cartCount})</div>
      </div>
    </div>
  );
}
