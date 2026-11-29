import type { ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallBack } from "./error_fallback";

type RouteErrorBoundaryProps = Readonly<{
  children: ReactNode;
}>;

export function RouteErrorBoundary({ children }: RouteErrorBoundaryProps) {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallBack}>{children}</ErrorBoundary>
  );
}
