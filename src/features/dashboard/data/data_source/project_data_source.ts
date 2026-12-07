import type { ApiResponse } from "../../../../types/api_response";
import type { CreateProjectRequestEntity } from "../../domain/entity/create_project_request_entity";

export interface IProjectDataSource {
  createProject(
    request: CreateProjectRequestEntity,
  ): Promise<ApiResponse<void>>;
}
