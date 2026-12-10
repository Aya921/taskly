import { Navigate, Outlet } from "react-router";
import { getToken } from "../utils/get_token";
import { RoutesName } from "./routes_name";

export function GuestRoute() {
  if (getToken()) {
    return <Navigate to={RoutesName.projects} replace />;
  }

  return <Outlet />;
}
