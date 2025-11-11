import { FaUser } from "react-icons/fa6";

const Logo = () => (
  <div
    className="w-1/2 lg:w-1/4 cursor-pointer font-semibold text-2xl"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <a
      className="flex justify-start lg:justify-center items-center gap-x-4"
      href="/"
    >
      <div
        whileHover={{
          rotate: 360,
          transition: { duration: 0.6 },
        }}
      >
        <FaUser />
      </div>
      <div
        transition={{ delay: 0.2, duration: 0.5 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        iamabd591
      </div>
    </a>
  </div>
);

export default Logo;
