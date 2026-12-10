import { Pagination } from "../../../../../shared/components/pagination";
import { CreateProjectFab } from "./create_project_fab";
import { ProjectsGrid } from "./projects_grid";
import { ProjectsListHeader } from "./projects_list_header";

export function ProjectsList() {
  return (
    <>
      <ProjectsListHeader />
     <div className="flex flex-col justify-between items-end h-full  ">
     <ProjectsGrid />
      
      <Pagination />
     </div>
     
      <CreateProjectFab />
    </>
  );
}
