import type { FallbackProps } from "react-error-boundary";
import { ErrorMessage } from "../error_message";

export function ErrorFallBack({
  resetErrorBoundary,
  error,
}: Readonly<FallbackProps>) {
  return (
    <ErrorMessage
      error={error instanceof Error ? error : null}
      onClick={resetErrorBoundary}
    />
  );
}
