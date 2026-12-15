import { createBrowserRouter, Navigate } from "react-router";
import { AuthLayout } from "../features/auth/presentation/layout/auth_layout";
import { RoutesName } from "./routes_name";
import { RouteErrorPage } from "../shared/components/error_boundary/route_error_page";
import { SignupPage } from "../features/auth/presentation/page/signup_page";
import { LoginPage } from "../features/auth/presentation/page/login_page";
import { AuthProvider } from "../context/auth_provider";
import { ProtectedRoute } from "./protected_route";
import { GuestRoute } from "./guest_route";
import { UserRouter } from "./user_router";
import { LayoutPage } from "../layout/pages/layout_page";
import { AddProjectPage } from "../features/dashboard/presentation/pages/add_project_page";
import { ProjectPage } from "../features/dashboard/presentation/pages/project_page";
import { EpicsPage } from "../features/dashboard/presentation/pages/epics_page";
import { TasksPage } from "../features/dashboard/presentation/pages/task_page";
import { MembersPage } from "../features/dashboard/presentation/pages/members_page";
import { EditProjectPage } from "../features/dashboard/presentation/pages/edit_page";
import { ForgetPasswordPage } from "../features/auth/presentation/page/forgetpassword_page";
import { ResetPasswordPage } from "../features/auth/presentation/page/resetpassword_page";


export const router = createBrowserRouter([
  {
    element: <AuthProvider />,
    children: [
      {
        path: "*",
        element: <Navigate to={RoutesName.login} replace />,
      },
      {
        element: <GuestRoute />,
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
              {
                path: RoutesName.forgetPassword,
                element: <ForgetPasswordPage />,
              },
              {
                path: RoutesName.resetPassword,
                element: <ResetPasswordPage />,
              },
              
            ],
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
                        {
                          path: RoutesName.epics,
                          element: <EpicsPage />,
                          handle: { crumb: "Epics" },
                        },
                        {
                          path: RoutesName.tasks,
                          element: <TasksPage />,
                          handle: { crumb: "Tasks" },
                        },
                        {
                          path: RoutesName.members,
                          element: <MembersPage />,
                          handle: { crumb: "Members" },
                        },
                        {
                          path: RoutesName.editProject,
                          element: <EditProjectPage />,
                          handle: { crumb: "Edit Project" },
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
