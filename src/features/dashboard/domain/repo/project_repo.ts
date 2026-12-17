import type { ApiResponse } from "../../../../types/api_response";
import type { CreateProjectRequestEntity } from "../entity/create_project_request_entity";
import type { UpdateProjectRequestEntity } from "../entity/update_project_request_entity";
import type { ProjectEntity } from "../entity/project_entity";
import type { ProjectMemberEntity } from "../entity/project_member_entity";

export interface IProjectRepo {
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

