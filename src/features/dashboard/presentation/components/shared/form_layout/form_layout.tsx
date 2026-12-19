import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { InputField } from "../../../../../../shared/components/input_field";
import { TextAreaField } from "../../../../../../shared/components/text_area_field";
import {
  initializeNewProjectSchema,
  type TInitializeNewProjectSchema,
} from "../../../types/initialize_new_project_schema";
import type { ProjectEntity } from "../../../../domain/entity/project_entity";
import { FormActions } from "./form_actions";
import { FormIntro } from "./form_intro";

type ProjectFormLayoutProps = {
  project?: ProjectEntity;
  onSubmitButtonClick: (
    data: TInitializeNewProjectSchema,
  ) => void | Promise<void>;
  submitButtonText: string;
};

export function ProjectFormLayout({
  project,
  onSubmitButtonClick,
  submitButtonText,
}: Readonly<ProjectFormLayoutProps>) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    control,
  } = useForm<TInitializeNewProjectSchema>({
    resolver: zodResolver(initializeNewProjectSchema),
    defaultValues: {
      title: project?.name ?? "",
      description: project?.description ?? "",
    },
    mode: "onChange",
  });
  // const { refetch } = useProjects();

  const onSubmit: SubmitHandler<TInitializeNewProjectSchema> = async (data) => {
    await onSubmitButtonClick(data);
  };

  return (
    <div className="flex flex-col gap-0 px-0 pb-0 md:gap-8 md:px-8 md:pt-8 md:pb-12">
      <FormIntro title={project ? "Edit Project" : "Add Project"} />

      <form
        className="flex w-full flex-col gap-6 md:gap-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        <InputField
          label="Project Title"
          placeholder={project?.name ?? "Enter your project title"}
          autoComplete="projectTitle"
          labelClassName="uppercase"
          required={true}
          register={register("title")}
          error={errors.title?.message}
        />
        <TextAreaField
          label="Project Description"
          placeholder={project?.description ?? "Enter your project description"}
          autoComplete="projectDescription"
          optional={true}
          error={errors.description?.message}
          register={register("description")}
          control={control}
        />
        <FormActions
          isValid={isValid}
          isSubmitting={isSubmitting}
          submitButtonText={submitButtonText}
        />
      </form>
    </div>
  );
}
