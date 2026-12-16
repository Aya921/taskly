import type { ApiResponse } from "../../../../types/api_response";
import type { UseCase } from "../../../../usecase/usecase";
import type { UpdateProjectRequestEntity } from "../entity/update_project_request_entity";
import type { IProjectRepo } from "../repo/project_repo";

export class UpdateProjectUseCase implements UseCase<
  UpdateProjectRequestEntity,
  ApiResponse<void>
> {
  private readonly projectRepo: IProjectRepo;
  constructor(projectRepo: IProjectRepo) {
    this.projectRepo = projectRepo;
  }

  async execute(
    request: UpdateProjectRequestEntity,
  ): Promise<ApiResponse<void>> {
    return this.projectRepo.updateProject(request);
  }
}
