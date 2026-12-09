import { Pagination } from "../../../../../shared/components/pagination";
import type { ProjectEntity } from "../../../domain/entity/project_entity";
import { CreateProjectFab } from "./create_project_fab";
import { ProjectsGrid } from "./projects_grid";
import { ProjectsListHeader } from "./projects_list_header";

type ProjectsListProps = {
  projects: ProjectEntity[];
};

export function ProjectsList({ projects }: Readonly<ProjectsListProps>) {
  return (
    <>
      <ProjectsListHeader />
      <ProjectsGrid projects={projects} />
      <div className="mt-2 flex bg-red-300 justify-end md:mt-4">
        <Pagination />
      </div>
      <CreateProjectFab />
    </>
  );
}
