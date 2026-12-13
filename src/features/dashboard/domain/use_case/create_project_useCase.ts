import type { ApiResponse } from "../../../../types/api_response";
import type { UseCase } from "../../../../usecase/usecase";
import type { CreateProjectRequestEntity } from "../entity/create_project_request_entity";
import type { IProjectRepo } from "../repo/project_repo";

export class CreateProjectUseCase implements UseCase<
  CreateProjectRequestEntity,
  ApiResponse<void>
> {
  private readonly projectRepo: IProjectRepo;
  constructor(projectRepo: IProjectRepo) {
    this.projectRepo = projectRepo;
  }

  async execute(
    request: CreateProjectRequestEntity,
  ): Promise<ApiResponse<void>> {
    return this.projectRepo.createProject(request);
  }
}
