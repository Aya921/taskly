import { toast } from "sonner";
import { createProjectUseCase } from "../../../../di/project_di";
import { FormProTip } from "../components/shared/form_layout/form_pro_tip";
import type { TInitializeNewProjectSchema } from "../types/initialize_new_project_schema";
import { useProjects } from "../hooks/use_projects";
import { useNavigate } from "react-router";
import { RoutesName } from "../../../../routes/routes_name";
import { ProjectFormLayout } from "../components/shared/form_layout/form_layout";
import { FormPageHeader } from "../components/projects/project_page_header";

export function AddProjectPage() {
  const { refetch } = useProjects();
  const navigate = useNavigate();
  const onSubmitButtonClick = async (data: TInitializeNewProjectSchema) => {
    const response = await createProjectUseCase.execute({
      name: data.title,
      description: data.description,
    });

    if (response.success) {
      toast.success("Project created successfully");
      refetch();
      void navigate(RoutesName.projects);
    } else {
      toast.error(
        response.error ??
          "Something went wrong when creating the project. Please try again later",
      );
    }
  };
  return (
    <div className="flex flex-col px-6 md:gap-11 md:px-0">
      <FormPageHeader title="Add Project" />

      <div className="mx-auto flex w-full max-w-[512px] flex-col pt-8 md:max-w-[672px] md:rounded-lg md:border md:border-palette-021 md:bg-background-default md:pt-0 md:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
        <ProjectFormLayout
          onSubmitButtonClick={onSubmitButtonClick}
          submitButtonText="Create Project"
        />
        <FormProTip />
      </div>
    </div>
  );
}
