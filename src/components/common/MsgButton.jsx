import { FaArrowRight } from "react-icons/fa6";

function MsgButton() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "923351338139";
    const message = "Hi Abdul Hanan! I’d like to discuss a project with you.";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <button
      className="group relative w-60 h-16 flex items-center justify-between px-6 rounded-full
      bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white font-semibold 
      transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg 
      hover:shadow-purple-400/30 cursor-pointer"
      onClick={handleWhatsAppClick}
    >
      <span className="text-lg capitalize tracking-wide">Let's talk now</span>
      <span
        className="w-10 h-10 bg-white rounded-full flex justify-center items-center 
       text-black transition-all duration-300 group-hover:translate-x-1 
      group-hover:bg-gray-100"
      >
        <FaArrowRight className="text-lg" />
      </span>
    </button>
  );
}

export default MsgButton;
