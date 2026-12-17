import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProjectMembersUseCase } from "../../../../di/project_di";
import type { ProjectMemberEntity } from "../../domain/entity/project_member_entity";

export const useProjectMembers = () => {
  const { projectId } = useParams();
  const [members, setMembers] = useState<ProjectMemberEntity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
 

  useEffect(() => {
    console.log(projectId)
    if (!projectId) return;

    let ignore = false;
    void getProjectMembersUseCase.execute(projectId).then((response) => {
      if (ignore) return;
      console.log(response)
      if (response.success) {
        setMembers(response.data ?? []);
        setErrorMessage(null);
      } else {
        setMembers([]);
        setErrorMessage(
          response.error ??
            "Something went wrong when loading members. Please try again later",
        );
      }
      setIsLoading(false);
    });

    return () => {
      ignore = true;
    };
  }, [projectId, reloadKey]);

  const refetch = useCallback(() => {
    setIsLoading(true);
    setErrorMessage(null);
    setReloadKey((key) => key + 1);
  }, []);

  return {
    members,
    isLoading: projectId ? isLoading : false,
    errorMessage: projectId ? errorMessage : "Project ID not found",
    refetch,
    hasMembers: members.length > 0,
  };
};
