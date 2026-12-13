import HeroSection from "@/pages/Home/HeroSection";
import NavBar from "@/components/common/NavBar";

const Header = () => {
  return (
    <div className="flex w-full flex-col bg-background">
      <NavBar />
      <HeroSection />
    </div>
  );
};

export default Header;
