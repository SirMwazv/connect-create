import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/* The design kit binds to the DOM when it loads, so mount it after React's first commit. */
const kit = ["/taste/system.js", "/taste/motion/motion.js", "/taste/layout/layout.js"];

requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    for (const src of kit) {
      import(/* @vite-ignore */ src).catch((error) => console.warn("kit", src, error));
    }
  });
});
