import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { InputField } from "../../../../../shared/components/input_field";
import { TextAreaField } from "../../../../../shared/components/text_area_field";
import { createProjectUseCase } from "../../../../../di/project_di";
import {
  initializeNewProjectSchema,
  type TInitializeNewProjectSchema,
} from "../../types/initialize_new_project_schema";
import { AddProjectActions } from "./add_project_actions";
import { AddProjectIntro } from "./add_project_intro";
import { useProjects } from "../../hooks/use_projects";

export function AddProjectForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
    control,
  } = useForm<TInitializeNewProjectSchema>({
    resolver: zodResolver(initializeNewProjectSchema),
    defaultValues: {
      title: "",
      description: "",
    },
    mode: "onChange",
  });
  const { refetch } = useProjects();

  const onSubmit: SubmitHandler<TInitializeNewProjectSchema> = async (data) => {
    const response = await createProjectUseCase.execute({
      name: data.title,
      description: data.description,
    });

    if (response.success) {
      toast.success("Project created successfully");
      reset();
      refetch();
    } else {
      toast.error(
        response.error ??
          "Something went wrong when creating the project. Please try again later",
      );
    }
  };

  return (
    <div className="flex flex-col gap-0 px-0 pb-0 md:gap-8 md:px-8 md:pt-8 md:pb-12">
      <AddProjectIntro />

      <form
        className="flex w-full flex-col gap-6 md:gap-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        <InputField
          label="Project Title"
          placeholder="Enter your project title"
          autoComplete="projectTitle"
          labelClassName="uppercase"
          required={true}
          register={register("title")}
          error={errors.title?.message}
        />
        <TextAreaField
          label="Project Description"
          placeholder="Enter your project description"
          autoComplete="projectDescription"
          optional={true}
          error={errors.description?.message}
          register={register("description")}
          control={control}
        />
        <AddProjectActions isValid={isValid} isSubmitting={isSubmitting} />
      </form>
    </div>
  );
}
