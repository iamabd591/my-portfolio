import HaveAProject from "@/components/common/HaveAProject";
import Services from "@/pages/Home/Services/index.jsx";
import { pageTransition } from "@/lib/animations";
import Projects from "@/pages/Home/Projects";
import AboutMe from "@/pages/Home/AboutMe";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { MotionDiv } from "@/lib/motion";
import Form from "@/pages/Contact/Form";
import { useEffect } from "react";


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
    <MotionDiv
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
    </MotionDiv>
  );
};

export default Home;
