import type { ApiResponse } from "../../../../types/api_response";
import type { CreateProjectRequestEntity } from "../../domain/entity/create_project_request_entity";
import type { ProjectEntity } from "../../domain/entity/project_entity";

export interface IProjectDataSource {
  createProject(
    request: CreateProjectRequestEntity,
  ): Promise<ApiResponse<void>>;
  getProjects(): Promise<ApiResponse<ProjectEntity[]>>;
}
