import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HomeComponent from "./home";
import AboutComponent from "./about";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HomeComponent />
    <AboutComponent />
  </StrictMode>
);
