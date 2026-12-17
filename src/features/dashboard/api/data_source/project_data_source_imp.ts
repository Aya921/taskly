import type { ApiResponse } from "../../../../types/api_response";
import { executeRequest } from "../../../../utils/handle_api";
import type { IProjectDataSource } from "../../data/data_source/project_data_source";
import type { CreateProjectRequestEntity } from "../../domain/entity/create_project_request_entity";
import type { UpdateProjectRequestEntity } from "../../domain/entity/update_project_request_entity";
import type { ProjectEntity } from "../../domain/entity/project_entity";
import type { ProjectMemberEntity } from "../../domain/entity/project_member_entity";
import { ProjectService } from "../client/project_service";
import type { ProjectDTO } from "../dto/project_dto";
import type { ProjectMemberDTO } from "../dto/project_member_dto";
import { toCreateProjectRequest } from "../mapper/to_create_project_request";
import { toUpdateProjectRequest } from "../mapper/to_update_project_request";
import { toProjectEntity } from "../mapper/to_project_entity";
import { toProjectMemberEntity } from "../mapper/to_project_member_entity";

export class ProjectDataSourceImp implements IProjectDataSource {
  private readonly projectService: ProjectService;
  constructor(projectService: ProjectService) {
    this.projectService = projectService;
  }

  async createProject(
    request: CreateProjectRequestEntity,
  ): Promise<ApiResponse<void>> {
    return executeRequest({
      callback: () =>
        this.projectService.createProject(toCreateProjectRequest(request)),
      fallbackError: "Create project failed",
      mapSuccess: () => undefined,
      requireBody: false,
    });
  }

  async updateProject(
    request: UpdateProjectRequestEntity,
  ): Promise<ApiResponse<void>> {
    return executeRequest({
      callback: () =>
        this.projectService.updateProject(
          request.id,
          toUpdateProjectRequest(request),
        ),
      fallbackError: "Update project failed",
      mapSuccess: () => undefined,
      requireBody: false,
    });
  }

  async getProjects(): Promise<ApiResponse<ProjectEntity[]>> {
    return executeRequest({
      callback: () => this.projectService.getProjects(),
      fallbackError: "Get projects failed",
      mapSuccess: (data) => {
        
        return (data as ProjectDTO[]).map(toProjectEntity);
      },
      requireBody: true,
    });
  }

  async getProjectMembers(
    projectId: string,
  ): Promise<ApiResponse<ProjectMemberEntity[]>> {
    return executeRequest({
      callback: () => this.projectService.getProjectMembers(projectId),
      fallbackError: "Get project members failed",
      mapSuccess: (data) =>
        (data as ProjectMemberDTO[]).map(toProjectMemberEntity),
      requireBody: true,
    });
  }
}

