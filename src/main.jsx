import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./store/index.js";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  duration: 600, // Animation duration in ms
  easing: "ease-in-out", // Smooth easing
  once: false, // Animate only once per element
  offset: 10, // Trigger 100px before viewport
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
