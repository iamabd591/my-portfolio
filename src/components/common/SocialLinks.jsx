import { MotionA, MotionDiv, MotionH3 } from "@/lib/motion";
import {
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
const SocialLinks = ({
  title = "Social Accounts",
  links = [],
  centered = false,
}) => {
  const defaultLinks = [
    {
      href: "https://www.facebook.com/iamabd591",
      hoverColor: "#3b5998",
      ariaLabel: "Facebook",
      icon: FaFacebook,
    },
    {
      href: "https://www.instagram.com/iamabd591/",
      hoverColor: "#E1306C",
      ariaLabel: "Instagram",
      icon: FaInstagram,
    },
    {
      href: "https://www.linkedin.com/in/abdul-hanan-butt/",
      hoverColor: "#0077b5",
      ariaLabel: "LinkedIn",
      icon: FaLinkedin,
    },
    {
      href: "https://github.com/iamabd591",
      hoverColor: "#6e40c9",
      ariaLabel: "GitHub",
      icon: FaGithub,
    },
    {
      href: "https://wa.me/923114482591",
      hoverColor: "#25D366",
      ariaLabel: "WhatsApp",
      icon: FaWhatsapp,
    },
  ];

  const socialLinks = links.length > 0 ? links : defaultLinks;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        ease: "easeOut",
        duration: 0.5,
      },
    },
  };

  return (
    <MotionDiv
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      whileInView="visible"
      className={centered ? "text-center" : "text-left"}
      initial="hidden"
    >
      <MotionH3
        className="mb-4 text-xl font-semibold text-foreground sm:mb-6 sm:text-2xl"
        variants={itemVariants}
      >
        {title}
      </MotionH3>
      <MotionDiv
        className={`flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-6 ${
          centered ? "justify-center" : "justify-start"
        }`}
        variants={containerVariants}
      >
        {socialLinks.map((link, index) => {
          const IconComponent = link.icon;
          return (
            <MotionA
              className="text-foreground transition-colors duration-300"
              style={{ color: "var(--theme-foreground)" }}
              aria-label={link.ariaLabel}
              whileTap={{ scale: 0.9 }}
              rel="noopener noreferrer"
              variants={itemVariants}
              href={link.href}
              target="_blank"
              key={index}
              whileHover={{
                transition: { duration: 0.3 },
                color: link.hoverColor,
                scale: 1.15,
                rotate: 5,
              }}
            >
              <IconComponent size={24} />
            </MotionA>
          );
        })}
      </MotionDiv>
    </MotionDiv>
  );
};

export default SocialLinks;
