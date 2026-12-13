import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home", id: "home" },
  { to: "/#about", label: "About Me", id: "about" },
  { to: "/#services", label: "Services", id: "services" },
  { to: "/#projects", label: "Projects", id: "projects" },
  { to: "/#contact", label: "Contact", id: "contact" },
];

const getActiveId = (pathname, hash) => {
  if (pathname.startsWith("/project") || pathname === "/projects") {
    return "projects";
  }
  if (pathname === "/") {
    if (hash === "#about") return "about";
    if (hash === "#services") return "services";
    if (hash === "#projects") return "projects";
    if (hash === "#contact") return "contact";
    return "home";
  }
  return null;
};

const NavLinks = ({ onClick, variant = "pill" }) => {
  const location = useLocation();
  const [activeId, setActiveId] = useState(() =>
    getActiveId(location.pathname, location.hash)
  );

  useEffect(() => {
    setActiveId(getActiveId(location.pathname, location.hash));
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, to) => {
    if (to.includes("#")) {
      const id = to.split("#")[1];
      if (location.pathname === "/") {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", `/#${id}`);
          setActiveId(id === "home" ? "home" : id);
        }
      }
    } else if (to === "/" && location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
      setActiveId("home");
    }
    if (onClick) onClick();
  };

  const isPill = variant === "pill";

  return (
    <div
      className={
        isPill
          ? "flex w-max items-center justify-center gap-1.5 lg:gap-4"
          : "flex flex-col items-center gap-8"
      }
    >
      {links.map(({ to, label, id }) => {
        const isActive = activeId === id;

        return (
          <Link
            key={id}
            to={to}
            onClick={(e) => handleNavClick(e, to)}
            className={
              isPill
                ? `inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors lg:gap-2 lg:px-4 lg:text-base ${
                    isActive
                      ? "text-foreground"
                      : "text-foreground/70 hover:text-foreground"
                  }`
                : `inline-flex items-center gap-3 text-xl font-semibold ${
                    isActive ? "text-foreground" : "text-foreground/70"
                  }`
            }
          >
            <span
              className={`rounded-full bg-[#b6ff3b] transition-all duration-300 ${
                isActive
                  ? "opacity-100 scale-100 w-2 h-2"
                  : "opacity-0 scale-0 w-0 h-0"
              }`}
              aria-hidden={!isActive}
            />
            {label}
          </Link>
        );
      })}
    </div>
  );
};

export default NavLinks;
