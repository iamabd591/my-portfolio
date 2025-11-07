import HaveAProject from "../../components/common/HaveAProject";
import Header from "../../components/Header";
import Services from "./Services";
import Projects from "./Projects";
import AboutMe from "./AboutMe";

const Home = () => {
  return (
    <div className="w-full min-h-dvh">
      <Header />
      <Services />
      <Projects/>
      <AboutMe/>
      <HaveAProject/>
    </div>
  );
};

export default Home;
