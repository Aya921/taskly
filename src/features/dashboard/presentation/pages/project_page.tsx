import { AddProjectForm } from "../components/project/add_project_form";
import { ProjectPageHeader } from "../components/project/project_page_header";
import { ProjectProTip } from "../components/project/project_pro_tip";

export function ProjectPage() {
  return (
    <div className="flex flex-col gap-11">
      <ProjectPageHeader />

      <div className="mx-auto flex w-full max-w-[672px] flex-col bg-background-default rounded-lg border border-[1px] border-palette-021 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
        <AddProjectForm />
        <ProjectProTip />
      </div>
    </div>
  );
}
