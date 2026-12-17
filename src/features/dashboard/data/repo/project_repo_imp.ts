import type { ApiResponse } from "../../../../types/api_response";
import type { CreateProjectRequestEntity } from "../../domain/entity/create_project_request_entity";
import type { UpdateProjectRequestEntity } from "../../domain/entity/update_project_request_entity";
import type { ProjectEntity } from "../../domain/entity/project_entity";
import type { ProjectMemberEntity } from "../../domain/entity/project_member_entity";
import type { IProjectRepo } from "../../domain/repo/project_repo";
import type { IProjectDataSource } from "../data_source/project_data_source";

export class ProjectRepoImp implements IProjectRepo {
  private readonly projectDataSource: IProjectDataSource;
  constructor(projectDataSource: IProjectDataSource) {
    this.projectDataSource = projectDataSource;
  }

  createProject(
    request: CreateProjectRequestEntity,
  ): Promise<ApiResponse<void>> {
    return this.projectDataSource.createProject(request);
  }

  updateProject(
    request: UpdateProjectRequestEntity,
  ): Promise<ApiResponse<void>> {
    return this.projectDataSource.updateProject(request);
  }

  getProjects(): Promise<ApiResponse<ProjectEntity[]>> {
    return this.projectDataSource.getProjects();
  }

  getProjectMembers(
    projectId: string,
  ): Promise<ApiResponse<ProjectMemberEntity[]>> {
    return this.projectDataSource.getProjectMembers(projectId);
  }
}

