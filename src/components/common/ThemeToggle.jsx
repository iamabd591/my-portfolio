import { MdDarkMode, MdLightMode } from "react-icons/md";
import { MotionButton, MotionSpan } from "@/lib/motion";
import { AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/useTheme";

const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <MotionButton
      type="button"
      onClick={(event) => toggleTheme(event)}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative z-60 flex items-center justify-center overflow-hidden rounded-full border border-border bg-card text-foreground p-2.5 hover:border-secondary ${className}`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <MotionSpan
          key={theme}
          className="flex items-center justify-center"
          initial={{ opacity: 0, rotate: -90, scale: 0.45 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.45 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {isDark ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
        </MotionSpan>
      </AnimatePresence>
    </MotionButton>
  );
};

export default ThemeToggle;
