import AddProjectIcon from "../../../../../assets/images/addProject.svg?react";

export function AddProjectIntro() {
  return (
    <div className="flex gap-4 py-8">
      <div className="flex items-center justify-center rounded-[4px] bg-palette-029 p-3">
        <AddProjectIcon />
      </div>

      <div className="flex flex-col">
        <p className="text-heading-h2">Initialize New Project</p>
        <p className="text-body-medium-2">
          Define the scope and foundational details of your project.
        </p>
      </div>
    </div>
  );
}
