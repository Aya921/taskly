import type { ApiResponse } from "../../../../types/api_response";
import { executeRequest } from "../../../../utils/handle_api";
import type { IProjectDataSource } from "../../data/data_source/project_data_source";
import type { CreateProjectRequestEntity } from "../../domain/entity/create_project_request_entity";
import { ProjectService } from "../client/project_service";
import { toCreateProjectRequest } from "../mapper/to_create_project_request";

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
}
