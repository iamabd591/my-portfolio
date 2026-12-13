import { MotionA, MotionDiv, MotionH3 } from "@/lib/motion";
import { SOCIAL_ACCOUNTS } from "@/lib/aboutContent";
import {
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const SOCIAL_ICONS = {
  instagram: { icon: FaInstagram, hoverColor: "#E1306C" },
  facebook: { icon: FaFacebook, hoverColor: "#3b5998" },
  linkedin: { icon: FaLinkedin, hoverColor: "#0077b5" },
  whatsapp: { icon: FaWhatsapp, hoverColor: "#25D366" },
  github: { icon: FaGithub, hoverColor: "#6e40c9" },
};

const SocialLinks = ({ title = "Social Accounts", centered = false }) => {
  const socialLinks = SOCIAL_ACCOUNTS.map((account) => ({
    ...account,
    ...SOCIAL_ICONS[account.id],
  }));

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
      className={centered ? "text-center" : "text-left"}
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      whileInView="visible"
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
        {socialLinks.map((link) => {
          const IconComponent = link.icon;
          return (
            <MotionA
              whileHover={{
                transition: { duration: 0.3 },
                color: link.hoverColor,
                scale: 1.15,
                rotate: 5,
              }}
              className="text-foreground transition-colors duration-300"
              style={{ color: "var(--theme-foreground)" }}
              whileTap={{ scale: 0.9 }}
              rel="noopener noreferrer"
              aria-label={link.label}
              variants={itemVariants}
              href={link.href}
              target="_blank"
              key={link.id}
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
