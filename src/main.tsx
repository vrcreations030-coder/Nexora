
import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import "./styles/index.css";

const ROOT_ELEMENT_ID = "root";

function bootstrapApplication(): void {
  const rootElement = document.getElementById(ROOT_ELEMENT_ID);

  if (!rootElement) {
    throw new Error(
      `NEXORA initialization failed: #${ROOT_ELEMENT_ID} element was not found.`
    );
  }

  const root = createRoot(rootElement);

  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

bootstrapApplication();
