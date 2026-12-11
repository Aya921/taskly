import { useCallback, useEffect, useMemo, useState } from "react";
import { getProjectsUseCase } from "../../../../di/project_di";
import type { ProjectEntity } from "../../domain/entity/project_entity";
import { ProjectsContext } from "./projects_context";

type ProjectsProviderProps = {
  children: React.ReactNode;
};

export function ProjectsProvider({
  children,
}: Readonly<ProjectsProviderProps>) {
  const [projects, setProjects] = useState<ProjectEntity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    setErrorMessage(null);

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

  const refetch = useCallback(() => {
    setIsLoading(true);
    setErrorMessage(null);
    setReloadKey((key) => key + 1);
  }, []);

  const value = useMemo(
    () => ({
      projects,
      isLoading,
      errorMessage,
      hasProjects: projects.length > 0,
      refetch,
    }),
    [projects, isLoading, errorMessage, refetch],
  );

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
}
