import Header from "../../components/Header";
import Services from "./Services";
import Projects from "./Projects";

const Home = () => {
  return (
    <div className="w-full min-h-dvh">
      <Header />
      <Services />
      <Projects/>
    </div>
  );
};

export default Home;
