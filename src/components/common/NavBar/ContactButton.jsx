const ContactButton = ({ onClick, mobile = false }) => (
  <button
    onClick={onClick}
    className={`bg-300 ${mobile ? "px-6 py-3" : "h-12 w-44"} rounded-2xl font-semibold text-base hover:opacity-80`}
  >
    <a href="/contact">Contact Me</a>
  </button>
);

export default ContactButton;
