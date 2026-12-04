import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/instrument-sans/index.css";

import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Keep the browser from restoring a previous scroll position on refresh.
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

createRoot(document.getElementById("root")!).render(<App />);
