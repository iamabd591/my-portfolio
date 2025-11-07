import { Link } from "react-router-dom";

const PageLinks = ({ title = "Links", links = [] }) => {
  const defaultLinks = [
    { href: "#home", label: "Home", isAnchor: true },
    { href: "#about", label: "About", isAnchor: true },
    { href: "#services", label: "Services", isAnchor: true },
    { href: "/projects", label: "Projects", isAnchor: false },
    { href: "/contact", label: "Contact", isAnchor: false },
  ];

  const pageLinks = links.length > 0 ? links : defaultLinks;

  return (
    <div className="text-left">
      <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
        {title}
      </h3>
      <ul className="space-y-2 sm:space-y-3">
        {pageLinks.map((link, index) => (
          <li key={index}>
            {link.isAnchor ? (
              <a
                href={link.href}
                className="hover:text-200 transition-colors text-sm sm:text-base block"
              >
                {link.label}
              </a>
            ) : (
              <Link
                to={link.href}
                className="hover:text-200 transition-colors text-sm sm:text-base block"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PageLinks;