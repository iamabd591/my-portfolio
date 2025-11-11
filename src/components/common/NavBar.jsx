import ContactButton from "./NavBar/ContactButton";
import { GiHamburgerMenu } from "react-icons/gi";
import MobileMenu from "./NavBar/MobileMenu";
import NavLinks from "./NavBar/NavLinks";
import { useState } from "react";
import Logo from "./NavBar/Logo";
import { AnimatePresence } from "framer-motion";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleToggle = () => setIsOpen((prev) => !prev);

  return (
    <div className="flex justify-between items-center w-full text-white p-8 relative z-50">
      <Logo />

      <div className="hidden lg:flex justify-center items-center text-white text-base md:text-lg font-semibold gap-x-10 w-1/2">
        <NavLinks />
      </div>

      <div className="w-1/4 hidden lg:flex justify-center items-center">
        <ContactButton />
      </div>

      <div className="w-1/2 lg:hidden flex items-center justify-end">
        <button className="text-2xl" onClick={handleToggle}>
          <GiHamburgerMenu />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && <MobileMenu handleToggle={handleToggle} />}
      </AnimatePresence>
    </div>
  );
};

export default NavBar;
