import { createBrowserRouter } from "react-router";
import { AuthLayout } from "../features/auth/presentation/layout/auth_layout";
import { RoutesName } from "./routes_name";
import { RouteErrorPage } from "../shared/components/error_boundary/route_error_page";
import { SignupPage } from "../features/auth/presentation/page/signup_page";
import { LoginPage } from "../features/auth/presentation/page/login_page";
import { AuthProvider } from "../context/auth_provider";

export const router = createBrowserRouter([
  {
    element: (
      <AuthProvider>
        <AuthLayout />
      </AuthProvider>
    ),
    errorElement: <RouteErrorPage />,
    children: [
      {
        path: RoutesName.signup,
        element: <SignupPage />,
      },
      {
        path: RoutesName.login,
        element: <LoginPage />,
      },
    ],
  },
]);
