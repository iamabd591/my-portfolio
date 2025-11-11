import { motion } from "framer-motion";
import HaveAProject from "../../components/common/HaveAProject";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Services from "./Services";
import Projects from "./Projects";
import AboutMe from "./AboutMe";
import { pageTransition } from "../../lib/animations";

const Home = () => {
  return (
    <motion.div 
      className="w-full min-h-screen"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      <Header />
      <Services />
      <Projects/>
      <AboutMe/>
      <HaveAProject/>
      <Footer/>
    </motion.div>
  );
};

export default Home;
