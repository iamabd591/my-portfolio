import HaveAProject from "../../components/common/HaveAProject";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Services from "./Services";
import Projects from "./Projects";
import AboutMe from "./AboutMe";

const Home = () => {
  return (
    <div className="w-full min-h-screen">
      <Header />
      <Services />
      <Projects/>
      <AboutMe/>
      <HaveAProject/>
      <Footer/>
    </div>
  );
};

export default Home;
