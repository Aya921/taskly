import { Pagination } from "../../../../../shared/components/pagination";
import { HeaderWithBtn } from "../shared/header_with_btn";
import { CreateProjectFab } from "./create_project_fab";
import { ProjectsGrid } from "./projects_grid";
import { RoutesName } from "../../../../../routes/routes_name";
import { useNavigate } from "react-router";

export function ProjectsList() {
  const navigate = useNavigate();
  return (
    <>
      <HeaderWithBtn
        buttonClassName="text-label-large"
        title="Projects"
        subtitle="Manage and curate your projects"
        buttonDetails="Create New Project"
        buttonOnClick={() => navigate(RoutesName.addProject)}
      />
      <div className="flex h-full w-full flex-col justify-between gap-6">
        <ProjectsGrid />
        <Pagination />
      </div>

      <CreateProjectFab />
    </>
  );
}
