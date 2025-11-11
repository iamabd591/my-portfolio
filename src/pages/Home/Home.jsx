import HaveAProject from "../../components/common/HaveAProject";
import { pageTransition } from "../../lib/animations";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { motion } from "framer-motion";
import Services from "./Services";
import Projects from "./Projects";
import AboutMe from "./AboutMe";

const Home = () => {
  return (
    <motion.div
      className="w-full min-h-screen"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Header />
      <Services />
      <Projects />
      <AboutMe />
      <HaveAProject />
      <Footer />
    </motion.div>
  );
};

export default Home;
