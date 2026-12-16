import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { InputField } from "../../../../../shared/components/input_field";
import { TextAreaField } from "../../../../../shared/components/text_area_field";
import {
  initializeNewProjectSchema,
  type TInitializeNewProjectSchema,
} from "../../types/initialize_new_project_schema";
import { AddProjectActions } from "./add_project_actions";
import { AddProjectIntro } from "./add_project_intro";
import type { ProjectEntity } from "../../../domain/entity/project_entity";

type AddProjectFormProps = {
  project?: ProjectEntity;
  onSubmitButtonClick: (data: TInitializeNewProjectSchema) => void | Promise<void>;
  submitButtonText: string;
};

export function AddProjectForm({ project, onSubmitButtonClick, submitButtonText }: Readonly<AddProjectFormProps>) {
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
      <AddProjectIntro title={project ? "Edit Project" : "Add Project"} />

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
        <AddProjectActions isValid={isValid} isSubmitting={isSubmitting} submitButtonText={submitButtonText} />
      </form>
    </div>
  );
}

