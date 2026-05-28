import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// WHY ReactDOM.createRoot?
// This mounts your React app into the <div id="root"> in index.html.
// "createRoot" is the React 18 way — enables concurrent features.
ReactDOM.createRoot(document.getElementById("root")).render(
  // WHY StrictMode? It runs your components twice in dev mode
  // to help catch bugs early. Has NO effect in production.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
