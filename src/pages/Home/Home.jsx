import HaveAProject from "../../components/common/HaveAProject";
import { pageTransition } from "../../lib/animations";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { motion } from "framer-motion";
import { useEffect } from "react";
import Services from "./Services/index.jsx";
import Form from "../Contact/Form";
import Projects from "./Projects";
import AboutMe from "./AboutMe";

const Home = () => {
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="w-full min-h-screen"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Header />
      <AboutMe />
      <Services />
      <Form />
      <Projects />
      <HaveAProject />
      <Footer />
    </motion.div>
  );
};

export default Home;
