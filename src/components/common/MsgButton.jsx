import { MotionButton, MotionDiv, MotionSpan } from "@/lib/motion";
import { FaArrowRight } from "react-icons/fa6";

function MsgButton() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "923114482591";
    const message = "Hi Abdul Hanan! I'd like to discuss a project with you.";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <MotionButton
      className="group relative w-60 h-16 flex items-center justify-between px-6 rounded-full
      bg-linear-to-r from-secondary to-200 text-white font-semibold cursor-pointer"
      onClick={handleWhatsAppClick}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 10px 30px rgba(200, 19, 162, 0.4)",
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <span className="text-lg capitalize tracking-wide">Let's talk now</span>
      <MotionSpan
        className="w-10 h-10 bg-white rounded-full flex justify-center items-center text-black"
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
      >
        <MotionDiv
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaArrowRight className="text-lg" />
        </MotionDiv>
      </MotionSpan>
    </MotionButton>
  );
}

export default MsgButton;
