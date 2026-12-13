import { useNavigate } from "react-router";
import { Button } from "../../../../../shared/components/button";
import { RoutesName } from "../../../../../routes/routes_name";
import { ProjectPageHeader } from "./project_page_header";

export function ProjectsListHeader() {
  const navigate = useNavigate();

  return (
    <div className="flex items-end justify-between gap-4">
      <ProjectPageHeader
        title="Projects"
        subtitle="Manage and curate your projects"
      />
      <Button
        isValid={true}
        type="button"
        onClick={() => navigate(RoutesName.addProject)}
        className="hidden rounded-[2px] bg-linear-to-r from-[#003D9B] to-[#0052CC] px-6 py-3 text-label-large md:inline-flex"
      >
        Create New Project
      </Button>
    </div>
  );
}
