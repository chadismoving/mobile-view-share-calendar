import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/noto-sans-tc/wght.css";
import "@fontsource-variable/noto-serif-tc/wght.css";
import "./styles.css";
import "./themes.css";
import "./designs.css";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
