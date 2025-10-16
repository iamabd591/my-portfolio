import Header from "../../components/Header";
import Services from "./Services";
import Project from "./Project";

const Home = () => {
  return (
    <div className="w-full min-h-dvh">
      <Header />
      <Services />
      <Project/>
    </div>
  );
};

export default Home;
