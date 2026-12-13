import { ThemeProvider } from "@/context/ThemeProvider";
import { SITE_COPY } from "@/lib/aboutContent";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { StrictMode } from "react";
import App from "@/App.jsx";
import "@/index.css";

document.title = SITE_COPY.pageTitle;

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </StrictMode>
  </BrowserRouter>
);
