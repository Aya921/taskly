import { ErrorMessage } from "../../../../../shared/components/error_boundary/error_message";

type ProjectsErrorStateProps = {
  onRetry: () => void;
};

export function ProjectsErrorState({
  onRetry,
}: Readonly<ProjectsErrorStateProps>) {
  return (
    <ErrorMessage
      onClick={onRetry}
      title="Something went wrong"
      description="We're having trouble retrieving your projects right now. Please try again in a moment."
      actionLabel="Retry Connection"
    />
  );
}
