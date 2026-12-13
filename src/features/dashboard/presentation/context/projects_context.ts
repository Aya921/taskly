import { createContext } from "react";
import type { ProjectEntity } from "../../domain/entity/project_entity";

export type TProjectsContext = {
  projects: ProjectEntity[];
  isLoading: boolean;
  errorMessage: string | null;
  hasProjects: boolean;
  refetch: () => void;
};

export const ProjectsContext = createContext<TProjectsContext | null>(null);
