import { useProjects } from "../hooks/use_projects";
import { NoProjectsEmptyState } from "../components/projects/no_projects_empty_state";
import { ProjectsErrorState } from "../components/states/projects_error_state";
import { ProjectsList } from "../components/projects/projects_list";
import { ProjectsLoadingSkeleton } from "../components/projects/projects_loading_skeleton";

export function ProjectPage() {
  const { isLoading, errorMessage, hasProjects, refetch } = useProjects();

  if (isLoading) {
    return <ProjectsLoadingSkeleton />;
  }

  if (errorMessage) {
    return <ProjectsErrorState onRetry={refetch} />;
  }

  return (
    <div className="relative flex min-h-full flex-col gap-6 pb-28 md:gap-11 md:px-0 md:pb-0">
      {hasProjects ? (
        <ProjectsList />
      ) : (
        <NoProjectsEmptyState
          onClick={refetch}
          title="No Projects"
          description="You don't have any projects yet. Start by defining your first architectural workspace to begin tracking tasks and epics."
          actionLabel="Create New Project"
        />
      )}
    </div>
  );
}
