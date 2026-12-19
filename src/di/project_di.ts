import { ProjectService } from "../features/dashboard/api/client/project_service";
import { ProjectDataSourceImp } from "../features/dashboard/api/data_source/project_data_source_imp";
import { ProjectRepoImp } from "../features/dashboard/data/repo/project_repo_imp";
import { CreateProjectUseCase } from "../features/dashboard/domain/use_case/create_project_useCase";
import { GetProjectsUseCase } from "../features/dashboard/domain/use_case/get_projects_useCase";
import { GetProjectMembersUseCase } from "../features/dashboard/domain/use_case/get_project_members_useCase";
import { UpdateProjectUseCase } from "../features/dashboard/domain/use_case/update_project_useCase";

const projectService = new ProjectService();
const projectDataSourceImp = new ProjectDataSourceImp(projectService);
const projectRepoImp = new ProjectRepoImp(projectDataSourceImp);

export const createProjectUseCase = new CreateProjectUseCase(projectRepoImp);
export const getProjectsUseCase = new GetProjectsUseCase(projectRepoImp);
export const updateProjectUseCase = new UpdateProjectUseCase(projectRepoImp);
export const getProjectMembersUseCase = new GetProjectMembersUseCase(
  projectRepoImp,
);
