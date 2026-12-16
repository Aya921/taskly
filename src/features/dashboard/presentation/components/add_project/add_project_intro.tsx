import AddProjectIcon from "../../../../../assets/images/addProject.svg?react";

type AddProjectIntroProps = {
  title: string;
 
};

export function AddProjectIntro({ title }: Readonly<AddProjectIntroProps>) {
  return (
    <div className="flex flex-col gap-1 pb-8 md:flex-row md:items-start md:gap-4 md:py-8 md:pb-8">
      <div className="hidden items-center justify-center rounded-[4px] bg-palette-029 p-3 md:flex">
        <AddProjectIcon />
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-heading-h2 text-primary-default">
          {title}
        </p>
        <p className="text-body-medium-2 text-palette-012">
          Define the scope and foundational details of your project.
        </p>
      </div>
    </div>
  );
}
