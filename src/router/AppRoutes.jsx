import ProjectDetail from "../pages/Projects/ProjectDetail";
import AllProjects from "../pages/Projects/AllProjects";
import Contact from "../pages/Contact/Contact";
import { Route, Routes } from "react-router";
import Home from "../pages/Home/Home";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/project/:id" element={<ProjectDetail />} />
      <Route path="projects/" element={<AllProjects />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;
