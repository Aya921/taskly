import { useRouteError } from "react-router";
import { ErrorMessage } from "../error_message";

export function RouteErrorPage() {
  const error = useRouteError();
  return (
    <ErrorMessage
      error={error instanceof Error ? error : null}
      onClick={() => window.location.reload()}
    />
  );
}
