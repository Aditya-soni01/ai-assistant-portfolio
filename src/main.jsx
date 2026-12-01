import React from "react";
import ReactDOM from "react-dom/client";

import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource-variable/fira-code/wght.css";
import "./styles/index.css";

import App from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Mount failed: no element with id="root" found in index.html.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
