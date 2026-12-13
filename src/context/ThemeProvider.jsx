import { useCallback, useEffect, useRef, useState } from "react";
import { ThemeContext } from "@/context/theme-context";
import { revealTheme } from "@/lib/themeReveal";

const getInitialTheme = () => {
  if (typeof document === "undefined") return "dark";
  if (document.documentElement.classList.contains("light")) return "light";
  if (document.documentElement.classList.contains("dark")) return "dark";
  return "dark";
};

const applyThemeClass = (next) => {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(next);
  localStorage.setItem("theme", next);
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const isAnimating = useRef(false);

  useEffect(() => {
    applyThemeClass(theme);
  }, [theme]);

  const toggleTheme = useCallback(
    (event) => {
      if (isAnimating.current) return;

      const next = theme === "dark" ? "light" : "dark";
      const commit = () => {
        applyThemeClass(next);
        setTheme(next);
      };

      isAnimating.current = true;
      Promise.resolve(revealTheme({ event, nextTheme: next, commit })).finally(
        () => {
          isAnimating.current = false;
        }
      );
    },
    [theme]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
