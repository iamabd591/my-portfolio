import { Link } from "react-router-dom";

const NavLinks = ({ onClick }) => {
  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Me" },
    { to: "/services", label: "Services" },
    { to: "/projects", label: "Projects" },
  ];

  return (
    <>
      {links.map(({ to, label }) => (
        <Link
          className="text-white font-semibold"
          onClick={onClick}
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
