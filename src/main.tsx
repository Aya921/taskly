import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { RouteErrorBoundary } from "./shared/components/error_boundary/RouteErrorBoundary.tsx";
createRoot(document.getElementById("root")!).render(
  <RouteErrorBoundary>
    <App />
  </RouteErrorBoundary>,
);
