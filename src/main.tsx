import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import AdminDashboard from "./admin/AdminDashboard";
import InfoPage from "./InfoPage";
import "./styles/index.css";
import "./styles/commerce-theme.css";

const ROOT_ELEMENT_ID = "root";

function bootstrapApplication(): void {
  const rootElement = document.getElementById(ROOT_ELEMENT_ID);

  if (!rootElement) {
    throw new Error(
      `NEXORA initialization failed: #${ROOT_ELEMENT_ID} element was not found.`
    );
  }

  const root = createRoot(rootElement);
  const currentPath = window.location.pathname;
  const isAdminRoute = currentPath === "/admin" || currentPath === "/admin/";
  const normalizedPath = currentPath.endsWith("/") ? currentPath.slice(0, -1) : currentPath;
  const isInfoRoute = ["/about", "/contact", "/privacy-policy", "/terms-of-use", "/affiliate-disclosure", "/shopping-disclaimer"].includes(normalizedPath);

  root.render(
    <StrictMode>
      {isAdminRoute ? <AdminDashboard /> : isInfoRoute ? <InfoPage /> : <App />}
    </StrictMode>
  );
}

bootstrapApplication();
