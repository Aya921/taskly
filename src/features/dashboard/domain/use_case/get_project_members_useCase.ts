import type { ApiResponse } from "../../../../types/api_response";
import type { UseCase } from "../../../../usecase/usecase";
import type { ProjectMemberEntity } from "../entity/project_member_entity";
import type { IProjectRepo } from "../repo/project_repo";

export class GetProjectMembersUseCase implements UseCase<
  string,
  ApiResponse<ProjectMemberEntity[]>
> {
  private readonly projectRepo: IProjectRepo;
  constructor(projectRepo: IProjectRepo) {
    this.projectRepo = projectRepo;
  }

  async execute(
    projectId: string,
  ): Promise<ApiResponse<ProjectMemberEntity[]>> {
    return this.projectRepo.getProjectMembers(projectId);
  }
}
