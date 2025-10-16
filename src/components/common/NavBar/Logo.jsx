import { FaUser } from "react-icons/fa6";

const Logo = () => (
  <div className="w-1/2 lg:w-1/4 cursor-pointer font-semibold text-2xl">
    <a className="flex justify-start lg:justify-center items-center gap-x-4" href="/">
      <FaUser />
      <div>iamabd591</div>
    </a>
  </div>
);

export default Logo;
