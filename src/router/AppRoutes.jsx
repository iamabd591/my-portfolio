import { AnimatePresence } from "framer-motion";
import ProjectDetail from "../pages/Projects/ProjectDetail";
import AllProjects from "../pages/Projects/AllProjects";
import Contact from "../pages/Contact/Contact";
import { Route, Routes, useLocation } from "react-router";
import Home from "../pages/Home/Home";

const AppRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="projects/" element={<AllProjects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
