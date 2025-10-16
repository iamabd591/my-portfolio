import { Link } from "react-router-dom";

const NavLinks = ({ onClick }) => {
  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Me" },
    { to: "#services", label: "Services" },
    { to: "#projects", label: "Projects" },
  ];

  const handleNavigation = (e, to) => {
    if (to.startsWith("#")) {
      e.preventDefault();
      const sectionId = to.substring(1);
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = to;
    }
    if (onClick) onClick();
  };

  return (
    <>
      {links.map(({ to, label }) => (
        <Link
          className="text-white font-semibold"
          onClick={(e) => handleNavigation(e, to)}
          key={to}
          to={to}
        >
          {label}
        </Link>
      ))}
    </>
  );
};

export default NavLinks;
