import { Pagination } from "../../../../../shared/components/pagination";
import { CreateProjectFab } from "./create_project_fab";
import { ProjectsGrid } from "./projects_grid";
import { ProjectsListHeader } from "./projects_list_header";

export function ProjectsList() {
  return (
    <>
      <ProjectsListHeader />
      <ProjectsGrid />
      <div className="mt-2 flex justify-end md:mt-4">
        <Pagination />
      </div>
      <CreateProjectFab />
    </>
  );
}
