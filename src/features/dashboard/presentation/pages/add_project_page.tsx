import { AddProjectForm } from "../components/add_project/add_project_form";
import { ProjectProTip } from "../components/add_project/project_pro_tip";
import { ProjectPageHeader } from "../components/projects/project_page_header";

export function AddProjectPage() {
  return (
    <div className="flex flex-col px-6 md:gap-11 md:px-0">
      <ProjectPageHeader title="Add Project" />

      <div className="mx-auto flex w-full max-w-[512px] flex-col pt-8 md:max-w-[672px] md:rounded-lg md:border md:border-palette-021 md:bg-background-default md:pt-0 md:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
        <AddProjectForm />
        <ProjectProTip />
      </div>
    </div>
  );
}
