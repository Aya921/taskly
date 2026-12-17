import type { ApiResponse } from "../../../../types/api_response";
import type { CreateProjectRequestEntity } from "../../domain/entity/create_project_request_entity";
import type { UpdateProjectRequestEntity } from "../../domain/entity/update_project_request_entity";
import type { ProjectEntity } from "../../domain/entity/project_entity";
import type { ProjectMemberEntity } from "../../domain/entity/project_member_entity";

export interface IProjectDataSource {
  createProject(
    request: CreateProjectRequestEntity,
  ): Promise<ApiResponse<void>>;
  updateProject(
    request: UpdateProjectRequestEntity,
  ): Promise<ApiResponse<void>>;
  getProjects(): Promise<ApiResponse<ProjectEntity[]>>;
  getProjectMembers(
    projectId: string,
  ): Promise<ApiResponse<ProjectMemberEntity[]>>;
}

