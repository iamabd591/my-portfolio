import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const SocialLinks = ({ title = "Social Accounts", links = [] }) => {
  const defaultLinks = [
    {
      href: "https://www.facebook.com/iamabd591",
      hoverColor: "hover:text-blue-500",
      ariaLabel: "Facebook",
      icon: FaFacebook,
    },
    {
      href: "https://www.instagram.com/iamabd591/",
      hoverColor: "hover:text-pink-500",
      ariaLabel: "Instagram",
      icon: FaInstagram,
    },
    {
      href: "https://www.linkedin.com/in/abdul-hanan-butt/",
      hoverColor: "hover:text-blue-600",
      ariaLabel: "LinkedIn",
      icon: FaLinkedin,
    },
    {
      href: "https://github.com/iamabd591",
      hoverColor: "hover:text-gray-300",
      ariaLabel: "GitHub",
      icon: FaGithub,
    },
    {
      href: "https://wa.me/923351338139",
      hoverColor: "hover:text-green-500",
      ariaLabel: "WhatsApp",
      icon: FaWhatsapp,
    },
  ];

  const socialLinks = links.length > 0 ? links : defaultLinks;

  return (
    <div className="text-left">
      <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
        {title}
      </h3>
      <div className="flex justify-start space-x-4 sm:space-x-6 flex-wrap">
        {socialLinks.map((link, index) => {
          const IconComponent = link.icon;
          return (
            <a
              className={`text-gray-400 ${link.hoverColor} transition-all duration-300 transform hover:scale-110 mb-2`}
              aria-label={link.ariaLabel}
              rel="noopener noreferrer"
              href={link.href}
              target="_blank"
              key={index}
            >
              <IconComponent size={24} />
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default SocialLinks;
