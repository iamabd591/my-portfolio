import { Route, Routes } from "react-router";
import Contact from "../pages/Contact";
import Home from "../pages/Home/Home";

const AppRoutes = () => {
  return (
    <Routes>
      {/* <Route path="/project/:id" element={<Project />} /> */}
      <Route path="/contact" element={<Contact />} />
      <Route path="/" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;
