import { GiHamburgerMenu } from "react-icons/gi";
import MobileMenu from "./NavBar/MobileMenu";
import ThemeToggle from "./ThemeToggle";
import NavLinks from "./NavBar/NavLinks";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleToggle = () => setIsOpen((prev) => !prev);

  return (
    <nav className="sticky top-0 z-50 w-full px-4 sm:px-6 pt-5 pb-3 sm:pt-6 sm:pb-4">
      <div className="relative flex items-center justify-end min-h-11">
        <div
          className="nav-glass hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center
            min-w-[min(90vw,42rem)] justify-center rounded-full px-4 lg:px-6 py-2"
        >
          <NavLinks variant="pill" />
        </div>

        <div className="relative z-[60] flex items-center gap-3 shrink-0">
          <ThemeToggle />
          <button
            className="md:hidden text-2xl text-foreground p-2 rounded-full border border-border bg-card/80 backdrop-blur-md"
            onClick={handleToggle}
            aria-label="Open menu"
          >
            <GiHamburgerMenu />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && <MobileMenu handleToggle={handleToggle} />}
      </AnimatePresence>
    </nav>
  );
};

export default NavBar;
