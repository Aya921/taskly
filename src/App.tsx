import { RouterProvider } from "react-router";
import { router } from "./routes/app_routes";
import { Toaster } from "sonner";
function App() {
  return (
    <>
      <Toaster richColors={true} position="top-right" />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
