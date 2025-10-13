import AppRoutes from "./router/AppRoutes";
import { Outlet } from "react-router";

function App() {
  return (
    <>
      <Outlet />
      <AppRoutes />
    </>
  );
}

export default App;
