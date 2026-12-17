import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/use_auth";
import { RoutesName } from "./routes_name";
import { LoadingState } from "../shared/components/states/loading_state";
import { ErrorMessage } from "../shared/components/error_boundary/error_message";

export function UserRouter() {
  const { status, restoreUserData } = useAuth();

  if (status === "loading") return <LoadingState />;
  if (status === "unauthenticated")
    return <Navigate to={RoutesName.login} replace />;
  if (status === "error")
    return <ErrorMessage error={null} onClick={restoreUserData} />;
  return <Outlet />;
}
