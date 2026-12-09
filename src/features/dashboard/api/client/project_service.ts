import { fetchRequestWrapper } from "../../../../data/fetch_request_wrapper";
import type { CreateProjectRequestDTO } from "../dto/create_project_request_dto";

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

  async getProjects() {
    console.log("came here")
    return fetchRequestWrapper(
      `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/rpc/get_projects`,
      {
        method: "GET",
        //body: JSON.stringify({}),
      },
    );
  }
}
