import HeroSection from "../pages/Home/HeroSection";
import NavBar from "./common/NavBar";

const Header = () => {
  return (
    <div className="w-full min-h-dvh bg-background flex flex-col gap-y-8 lg:gap-y-4">
      <NavBar />
      <HeroSection />
    </div>
  );
};

export default Header;
