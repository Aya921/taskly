import { useEffect, useState } from "react";
import { getProjectsUseCase } from "../../../../di/project_di";
import type { ProjectEntity } from "../../domain/entity/project_entity";
import { NoProjectsEmptyState } from "../components/projects/no_projects_empty_state";
import { ProjectsErrorState } from "../components/projects/projects_error_state";
import { ProjectsList } from "../components/projects/projects_list";
import { ProjectsLoadingSkeleton } from "../components/projects/projects_loading_skeleton";

export function ProjectPage() {
  const [projects, setProjects] = useState<ProjectEntity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    void getProjectsUseCase.execute().then((response) => {
      if (ignore) return;

      if (response.success) {
        setProjects(response.data ?? []);
        setErrorMessage(null);
      } else {
        setProjects([]);
        setErrorMessage(
          response.error ??
            "Something went wrong when loading projects. Please try again later",
        );
      }
      setIsLoading(false);
    });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const handleRetry = () => {
    setIsLoading(true);
    setErrorMessage(null);
    setReloadKey((key) => key + 1);
  };

  if (isLoading) {
    return <ProjectsLoadingSkeleton />;
  }

  if (errorMessage) {
    return <ProjectsErrorState onRetry={handleRetry} />;
  }

  const hasProjects = projects.length > 0;

  return (
    <div className="relative flex min-h-full flex-col gap-6 pb-28 md:gap-11 md:px-0 md:pb-0">
      {hasProjects ? (
        <ProjectsList projects={projects} />
      ) : (
        <NoProjectsEmptyState />
      )}
    </div>
  );
}
