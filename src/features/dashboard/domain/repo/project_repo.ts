import type { ApiResponse } from "../../../../types/api_response";
import type { CreateProjectRequestEntity } from "../entity/create_project_request_entity";

export interface IProjectRepo {
  createProject(
    request: CreateProjectRequestEntity,
  ): Promise<ApiResponse<void>>;
}
