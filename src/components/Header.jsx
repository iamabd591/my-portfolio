import HeroSection from "../pages/Home/HeroSection";
import NavBar from "./common/NavBar";

function Header() {
  return (
    <div className="w-full min-h-screen bg-primary">
      <NavBar />
      <HeroSection/>
    </div>
  );
}

export default Header;
