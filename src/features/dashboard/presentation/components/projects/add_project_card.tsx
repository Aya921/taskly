import AddProjectIcon from "../../../../../assets/images/addProjectIcon.svg?react";
import { useNavigate } from "react-router";
import { RoutesName } from "../../../../../routes/routes_name";

export function AddProjectCard() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-[8px] border border-[2px] border-dashed border-palette-016 bg-background-default p-5 md:gap-2 md:p-6">
      <button
        onClick={() => navigate(RoutesName.addProject)}
        type="button"
        className="flex cursor-pointer flex-col items-center justify-center gap-4"
      >
        <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-palette-003">
          <AddProjectIcon className="h-4 w-4" />
        </div>
        <p className="text-label-medium text-palette-001 uppercase">
          Add Project
        </p>
      </button>
    </div>
  );
}
