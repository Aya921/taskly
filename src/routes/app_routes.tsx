import { createBrowserRouter, Navigate } from "react-router";
import { AuthLayout } from "../features/auth/presentation/layout/auth_layout";
import { RoutesName } from "./routes_name";
import { RouteErrorPage } from "../shared/components/error_boundary/route_error_page";
import { SignupPage } from "../features/auth/presentation/page/signup_page";
import { LoginPage } from "../features/auth/presentation/page/login_page";
import { AuthProvider } from "../context/auth_provider";
import { ProtectedRoute } from "./protected_route";
import { UserRouter } from "./user_router";
import { LayoutPage } from "../layout/pages/layout_page";
import { AddProjectPage } from "../features/dashboard/presentation/pages/add_project_page";
import { ProjectPage } from "../features/dashboard/presentation/pages/project_page";

export const router = createBrowserRouter([
  {
    element: <AuthProvider />,
    children: [
      {
        path: "*",
        element: <Navigate to={RoutesName.login} replace />,
      },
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
                
                  element: <LayoutPage />,
                  children: [
                    {
                      path: RoutesName.projects,
                      handle: { crumb: "Projects" },
                      children: [
                        {
                          index: true,
                          element: <ProjectPage />,
                        },
                        {
                          path: RoutesName.addProject,
                          element: <AddProjectPage />,
                          handle: { crumb: "Add New Project" },
                        },
                      ],
                    },
                  ],
                
              },
            ],
          },
        ],
      },
    ],
  },
]);
