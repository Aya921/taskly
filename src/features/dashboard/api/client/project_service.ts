import { fetchRequestWrapper } from "../../../../data/fetch_request_wrapper";
import type { CreateProjectRequestDTO } from "../dto/create_project_request_dto";
import type { UpdateProjectRequestDTO } from "../dto/update_project_request_dto";

export class ProjectService {
  async createProject(req: CreateProjectRequestDTO) {
    return fetchRequestWrapper(
      `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/projects`,
      {
        method: "POST",
        body: JSON.stringify(req),
      },
    );
  }

  async updateProject(projectId: string, req: UpdateProjectRequestDTO) {
    return fetchRequestWrapper(
      `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/projects?id=eq.${encodeURIComponent(projectId)}`,
      {
        method: "PATCH",
        body: JSON.stringify(req),
      },
    );
  }

  async getProjects() {
    return fetchRequestWrapper(
      `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/rpc/get_projects`,
      {
        method: "GET",
        //body: JSON.stringify({}),
      },
    );
  }

  async getProjectMembers(projectId: string) {
    
    return fetchRequestWrapper(
      `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/rpc/get_project_members`,
      {
        method: "POST",
        body: JSON.stringify({ p_project_id: projectId }),
      },
    );
  }
}
