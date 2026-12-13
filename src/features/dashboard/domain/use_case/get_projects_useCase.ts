import type { ApiResponse } from "../../../../types/api_response";
import type { UseCase } from "../../../../usecase/usecase";
import type { ProjectEntity } from "../entity/project_entity";
import type { IProjectRepo } from "../repo/project_repo";

export class GetProjectsUseCase implements UseCase<
  void,
  ApiResponse<ProjectEntity[]>
> {
  private readonly projectRepo: IProjectRepo;
  constructor(projectRepo: IProjectRepo) {
    this.projectRepo = projectRepo;
  }

  async execute(): Promise<ApiResponse<ProjectEntity[]>> {
    return this.projectRepo.getProjects();
  }
}
