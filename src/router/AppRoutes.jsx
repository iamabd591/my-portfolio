import AllProjects from "../pages/Projects/AllProjects";
import { Route, Routes } from "react-router";
import Project from "../pages/Home/Project";
import Contact from "../pages/Contact";
import Home from "../pages/Home/Home";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="projects/" element={<AllProjects />} />
      <Route path="/project/:id" element={<Project />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;
