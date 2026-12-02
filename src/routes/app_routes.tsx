import { createBrowserRouter } from "react-router";
import { AuthLayout } from "../features/auth/presentation/layout/auth_layout";
import { RoutesName } from "./routes_name";
import { RouteErrorPage } from "../shared/components/error_boundary/route_error_page";
import { SignupPage } from "../features/auth/presentation/page/signup_page";
import { LoginPage } from "../features/auth/presentation/page/login_page";
import { AuthProvider } from "../context/auth_provider";
import { ProtectedRoute } from "./protected_route";
import { UserRouter } from "./user_router";
import { LayoutPage } from "../features/dashboard/presentation/pages/layout_page";

export const router = createBrowserRouter([
  {
    element: <AuthProvider />,
    children: [
      {
        element: <AuthLayout />,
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

      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <UserRouter />,
            children: [
              {
                path: RoutesName.dashboard,
                element: <LayoutPage />,
              },
            ],
          },
        ],
      },
    ],
  },
]);
