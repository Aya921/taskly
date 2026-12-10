import { useNavigate } from "react-router";
import EditProjectIcon from "../../../../../assets/images/editProject.svg?react";
import EpicsIcon from "../../../../../assets/images/epics.svg?react";
import MembersIcon from "../../../../../assets/images/member.svg?react";
import TasksIcon from "../../../../../assets/images/task.svg?react";
import { RoutesName } from "../../../../../routes/routes_name";
import { ProjectPagesIcons } from "./project_pages_icons";

type ProjectCardProps = {
  title: string;
  description: string;
  createdAt: string;
  projectId: string;
};

export function ProjectCard({
  title,
  description,
  createdAt,
  projectId,
}: Readonly<ProjectCardProps>) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col justify-between gap-2 rounded-[8px] border border-palette-016 bg-background-default p-5 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] md:gap-2 md:p-6">
      <p className="text-heading-h3-2 text-primary-default">{title}</p>
      <p className="line-clamp-2 text-body-medium-2 text-palette-001 md:line-clamp-3">
        {description}
      </p>
      <div className="flex items-center justify-between gap-3.5 pt-4">
        <ProjectPagesIcons
          icon={<EpicsIcon className="h-4 w-4" />}
          label="Epics"
          onClick={() => {
           void  navigate(`${RoutesName.epics.replace(":projectId", projectId)}`);
          }}
        />
        <ProjectPagesIcons
          icon={<TasksIcon className="h-4 w-4" />}
          label="Tasks"
          onClick={() => {
           void  navigate(`${RoutesName.tasks.replace(":projectId", projectId)}`);
          }}
        />
        <ProjectPagesIcons
          icon={<MembersIcon className="h-4 w-4" />}
          label="Members"
          onClick={() => {
           void  navigate(`${RoutesName.members.replace(":projectId", projectId)}`);
          }}
        />
        <ProjectPagesIcons
          icon={<EditProjectIcon className="h-4 w-4" />}
          label="Edit"
          onClick={() => {
           void  navigate(`${RoutesName.editProject.replace(":projectId", projectId)}`);
          }}
        />
      </div>

      <div className="mt-3 flex justify-between border-t border-palette-016 pt-4">
        <p className="text-caption text-palette-007 uppercase">Created At</p>
        <p className="text-body-medium text-palette-001">{createdAt}</p>
      </div>
    </div>
  );
}
