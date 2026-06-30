import React from "react";
import ReactDOM from "react-dom/client";
import HealthCheck from "../components/HealthCheck";
import "../index.css";

const rootEl = document.getElementById("root");
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <HealthCheck />
    </React.StrictMode>,
  );
}
