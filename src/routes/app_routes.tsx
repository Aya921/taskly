import { createBrowserRouter } from "react-router";
import { AuthLayout } from "../features/auth/presentation/layout/auth_layout";
import { RoutesName } from "./routes_name";
import { RouteErrorPage } from "../shared/components/error_boundary/route_error_page";

export const router=createBrowserRouter([
    {
        path:RoutesName.home,
        element:<AuthLayout/>,
        errorElement:<RouteErrorPage/>
      

    }
])