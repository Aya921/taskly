import { useEffect, useState } from "react";
import {  useNavigate } from "react-router";
import { Button } from "../../../../shared/components/button";
import { getProjectsUseCase } from "../../../../di/project_di";
import { RoutesName } from "../../../../routes/routes_name";
import type { ProjectEntity } from "../../domain/entity/project_entity";
import { NoProjectsEmptyState } from "../components/project/no_projects_empty_state";
import { ProjectCard } from "../components/project/project_card";
import { ProjectPageHeader } from "../components/project/project_page_header";
import { ProjectsErrorState } from "../components/project/projects_error_state";
import { ProjectsLoadingSkeleton } from "../components/project/projects_loading_skeleton";
import { formatCreatedAt } from "../../../../utils/format_data";
import { AddProjectCard } from "../components/project/add_project_card";
import PlusIcon from "../../../../assets/images/plus.svg?react";



export function ProjectPage() {
  const navigate = useNavigate();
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

  const hasProjects = projects.length > 0;

  const content = () => {
    if (isLoading) {
      return <ProjectsLoadingSkeleton />;
    }
    if (errorMessage) {
      return <ProjectsErrorState onRetry={handleRetry} />;
    }
    if (hasProjects) {
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] md:gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.name}
              description={project.description}
              createdAt={formatCreatedAt(project.createdAt)}
            />
          ))}
         <AddProjectCard />

        </div>
      );
    }
    return <NoProjectsEmptyState />;
  };

  return (
    <div className="relative flex min-h-full flex-col gap-6  pb-28 md:gap-11 md:px-0 md:pb-0">
      {!isLoading && !errorMessage && hasProjects && (
        <div className="flex items-end justify-between gap-4">
          <ProjectPageHeader
            title="Projects"
            subtitle="Manage and curate your projects"
          />
          <Button
            isValid={true}
            type="button"
            onClick={() => navigate(RoutesName.addProject)}
            className="hidden rounded-[2px] bg-linear-to-r from-[#003D9B] to-[#0052CC] px-6 py-3 text-label-large md:inline-flex"
          >
            Create New Project
          </Button>
        </div>
      )}

      {content()}

      {!isLoading && !errorMessage && hasProjects && (
        <Button
        isValid={true}
          type="button"
          aria-label="Create New Project"
          onClick={() => navigate(RoutesName.addProject)}
          className="fixed right-6 bottom-[100px] z-30 flex h-14 w-14  rounded-[12px] bg-linear-to-r from-[#003D9B] to-[#0052CC]   shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] md:hidden"
        >
          <PlusIcon className="h-[14px] w-[14px" />
        </Button>
      )}
     
    </div>
  );
}
