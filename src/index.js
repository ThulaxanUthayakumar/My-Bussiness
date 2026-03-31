// index.js - The entry point of your React app
// React Tip: This file tells React to render your App inside the <div id="root"> in public/index.html

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
