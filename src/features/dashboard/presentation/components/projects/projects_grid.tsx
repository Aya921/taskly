import { formatCreatedAt } from "../../../../../utils/format_data";
import { useProjects } from "../../hooks/use_projects";
import { AddProjectCard } from "./add_project_card";
import { ProjectCard } from "./project_card";

export function ProjectsGrid() {
  const { projects } = useProjects();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] md:gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.name}
          description={project.description}
          createdAt={formatCreatedAt(project.createdAt)}
          projectId={project.id}
        />
      ))}
      <AddProjectCard />
    </div>
  );
}
