import { toast } from "sonner";
import { useNavigate } from "react-router";
import { updateProjectUseCase } from "../../../../di/project_di";
import { RoutesName } from "../../../../routes/routes_name";
import { useProjects } from "../hooks/use_projects";
import { useEditProject } from "../hooks/use_edit_project";
import type { TInitializeNewProjectSchema } from "../types/initialize_new_project_schema";
import { LoadingState } from "../../../../shared/components/states/loading_state";
import { ErrorMessage } from "../../../../shared/components/error_boundary/error_message";
import { ProjectFormLayout } from "../components/shared/form_layout/form_layout";
import { FormProTip } from "../components/shared/form_layout/form_pro_tip";
import { FormPageHeader } from "../components/projects/project_page_header";

export function EditProjectPage() {
  const { projectId, project, isLoadingGetProjectById, errorGetProjectById } =
    useEditProject();
  const { refetch } = useProjects();
  const navigate = useNavigate();

  if (isLoadingGetProjectById) {
    return <LoadingState />;
  }
  if (errorGetProjectById || !project) {
    return (
      <ErrorMessage
        title="Error"
        description={
          "We're having trouble retrieving your project right now. Please try again in a moment."
        }
        onClick={() => refetch()}
      />
    );
  }

  const onSubmitButtonClick = async (data: TInitializeNewProjectSchema) => {
    const response = await updateProjectUseCase.execute({
      id: projectId ?? project.id,
      name: data.title,
      description: data.description,
    });

    if (response.success) {
      toast.success("Project updated successfully");
      refetch();
      void navigate(RoutesName.projects);
    } else {
      toast.error(
        response.error ??
          "Something went wrong when updating the project. Please try again later",
      );
    }
  };
  return (
    <div className="flex flex-col px-6 md:gap-11 md:px-0">
      <FormPageHeader title="Edit Project" />

      <div className="mx-auto flex w-full max-w-[512px] flex-col pt-8 md:max-w-[672px] md:rounded-lg md:border md:border-palette-021 md:bg-background-default md:pt-0 md:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
        <ProjectFormLayout
          project={project}
          onSubmitButtonClick={onSubmitButtonClick}
          submitButtonText="Save Changes"
        />
        <FormProTip />
      </div>
    </div>
  );
}
