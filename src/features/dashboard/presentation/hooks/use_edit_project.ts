import { useMemo } from "react";
import { useParams } from "react-router";
import { useProjects } from "./use_projects";

export const useEditProject = () => {
    const { projectId } = useParams();
    const { getProjectById, isLoading } = useProjects(); 
  
    const project = useMemo(
      () => (projectId ? getProjectById(projectId) ?? null : null),
      [projectId, getProjectById],
    );
  
    let error: string | null = null;
    if (!isLoading) {
      if (!projectId) error = "Project ID not found";
      else if (!project) error = "Project not found";
    }
  
    return {
      projectId,
      project,
      isLoadingGetProjectById: isLoading,
      errorGetProjectById: error,
    };
  };
