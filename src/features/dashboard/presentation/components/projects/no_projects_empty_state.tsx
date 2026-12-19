import NoProjectIcon from "../../../../../assets/images/noProject.svg?react";
import { Button } from "../../../../../shared/components/button";

type NoProjectsEmptyStateProps = {
  onClick: () => void;
  title: string;
  description: string;
  actionLabel: string;
};
export function NoProjectsEmptyState({
  onClick,
  title,
  description,
  actionLabel,
}: NoProjectsEmptyStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[43px] py-16">
      <NoProjectIcon className="size-[288px] shrink-0" />

      <div className="flex max-w-[448px] flex-col items-center gap-4 px-6">
        <p className="text-center text-display-medium text-primary-default">
          {title}
        </p>
        <p className="text-center text-heading-h3-2 text-palette-001">
          {description}
        </p>
      </div>

      <Button
        isValid={true}
        type="button"
        onClick={onClick}
        className="flex rounded-[4px] bg-linear-to-r from-[#003D9B] to-[#0052CC] px-8 py-4 text-heading-h3-2"
      >
        {actionLabel}
      </Button>
    </div>
  );
}
