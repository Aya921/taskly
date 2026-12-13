import { useNavigate } from "react-router";
import NoProjectIcon from "../../../../../assets/images/noProject.svg?react";
import { Button } from "../../../../../shared/components/button";
import { RoutesName } from "../../../../../routes/routes_name";

export function NoProjectsEmptyState() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[43px] py-16">
      <NoProjectIcon className="size-[288px] shrink-0" />

      <div className="flex max-w-[448px] flex-col items-center gap-4 px-6">
        <p className="text-center text-display-medium text-primary-default">
          No Projects
        </p>
        <p className="text-center text-heading-h3-2 text-palette-001">
          You don&apos;t have any projects yet. Start by defining your first
          architectural workspace to begin tracking tasks and epics.
        </p>
      </div>

      <Button
        isValid={true}
        type="button"
        onClick={() => navigate(RoutesName.addProject)}
        className="rounded-[4px] bg-linear-to-r from-[#003D9B] to-[#0052CC] px-8 py-4 text-heading-h3-2 flex "
      >
        Create New Project
      </Button>
    </div>
  );
}
