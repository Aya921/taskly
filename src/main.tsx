import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { RouteErrorBoundary } from "./shared/components/error_boundary/route_error_boundary.tsx";
createRoot(document.getElementById("root")!).render(
  <RouteErrorBoundary>
    <App />
  </RouteErrorBoundary>,
);
