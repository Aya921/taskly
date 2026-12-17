import ErrorIcon from "../../../assets/images/errorIcon.svg?react";
import { Button } from "../button";

type ErrorMessageProps = {
  error?: Error | null;
  onClick?: () => void;
  title?: string;
  description?: string;
  actionLabel?: string;
};

export function ErrorMessage({
  onClick,
  title = "Something went wrong",
  description = "We're having trouble retrieving your projects right now. Please try again in a moment.",
  actionLabel = "Retry Connection",
}: Readonly<ErrorMessageProps>) {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center gap-6">
      <ErrorIcon className="h-[64px] w-[64px] shrink-0 rounded-[12px]" />
      <div className="flex max-w-[307px] flex-col items-center gap-2 text-center">
        <h3 className="text-heading-h3 text-primary-default">{title}</h3>
        <p className="text-body-large   text-palette-001">
          {description}
        </p>
      </div>

      <Button
        isValid={true}
        type="button"
        onClick={onClick}
        className="rounded-[4px] bg-primary-default px-8 py-3 text-label-large shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      >
        {actionLabel}
      </Button>
    </div>
  );
}
