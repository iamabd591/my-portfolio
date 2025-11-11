import { motion } from "framer-motion";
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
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
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      className="text-left"
      whileInView="visible"
      initial="hidden"
    >
      <motion.h3
        className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6"
        variants={itemVariants}
      >
        {title}
      </motion.h3>
      <motion.div
        className="flex justify-start space-x-4 sm:space-x-6 flex-wrap"
        variants={containerVariants}
      >
        {socialLinks.map((link, index) => {
          const IconComponent = link.icon;
          return (
            <motion.a
              className={`text-gray-400 ${link.hoverColor} transition-all duration-300 transform hover:scale-110 mb-2`}
              aria-label={link.ariaLabel}
              whileTap={{ scale: 0.9 }}
              rel="noopener noreferrer"
              variants={itemVariants}
              href={link.href}
              target="_blank"
              key={index}
              whileHover={{
                scale: 1.2,
                rotate: 5,
                transition: { duration: 0.3 },
              }}
            >
              <IconComponent size={24} />
            </motion.a>
          );
        })}
      </motion.div>
    </motion.div>
  );
};

export default SocialLinks;
