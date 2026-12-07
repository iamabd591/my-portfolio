import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const ThemeContext = createContext(null);

const THEME_COLORS = {
  dark: "#000000",
  light: "#f5f5f7",
};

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

const getRevealOrigin = (event) => {
  if (event?.currentTarget instanceof HTMLElement) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }

  if (typeof event?.clientX === "number" && typeof event?.clientY === "number") {
    return { x: event.clientX, y: event.clientY };
  }

  return {
    x: window.innerWidth - 48,
    y: 48,
  };
};

const runOverlayReveal = ({ x, y, nextTheme, onDone }) => {
  const overlay = document.createElement("div");
  overlay.className = "theme-reveal-overlay";
  overlay.style.background = THEME_COLORS[nextTheme];

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  overlay.style.setProperty("--theme-reveal-x", `${x}px`);
  overlay.style.setProperty("--theme-reveal-y", `${y}px`);
  overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      overlay.style.clipPath = `circle(${endRadius}px at ${x}px ${y}px)`;
    });
  });

  const finish = () => {
    overlay.removeEventListener("transitionend", finish);
    onDone();
    overlay.remove();
  };

  overlay.addEventListener("transitionend", finish);
  window.setTimeout(finish, 900);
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
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const { x, y } = getRevealOrigin(event);

      const commit = () => {
        applyThemeClass(next);
        setTheme(next);
      };

      if (prefersReduced) {
        commit();
        return;
      }

      isAnimating.current = true;
      const unlock = () => {
        isAnimating.current = false;
      };

      if (typeof document.startViewTransition === "function") {
        const transition = document.startViewTransition(commit);

        transition.ready
          .then(() => {
            const endRadius = Math.hypot(
              Math.max(x, window.innerWidth - x),
              Math.max(y, window.innerHeight - y)
            );

            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 700,
                easing: "cubic-bezier(0.4, 0, 0.2, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {});

        transition.finished.finally(unlock);
        return;
      }

      runOverlayReveal({
        x,
        y,
        nextTheme: next,
        onDone: () => {
          commit();
          unlock();
        },
      });
    },
    [theme]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
