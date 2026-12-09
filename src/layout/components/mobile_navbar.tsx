import { MobileNavbarItem } from "./mobile_navbar_item";
import DetailsIcon from "../../assets/images/details.svg?react";
import MemberIcon from "../../assets/images/member.svg?react";
import ProjectIcon from "../../assets/images/projects.svg?react";
import TaskIcon from "../../assets/images/task.svg?react";
import EpicsIcon from "../../assets/images/epics.svg?react";
import { useParams } from "react-router";
import { RoutesName } from "../../routes/routes_name";

export function MobileNavbar() {
  const { projectId } = useParams();

  const projectLink = (page: string) =>
    projectId ? `/projects/${projectId}/${page}` : RoutesName.addProject;

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-40 flex h-[80px] items-center justify-between border-t border-palette-003 bg-palette-003 px-[28px]">
      <MobileNavbarItem Icon={EpicsIcon} label="Epics" href={projectLink("")} />
      <MobileNavbarItem Icon={TaskIcon} label="Tasks" href={projectLink("")} />
      <MobileNavbarItem
        Icon={ProjectIcon}
        label="Projects"
        href={projectLink("")}
      />
      <MobileNavbarItem
        Icon={MemberIcon}
        label="Members"
        href={projectLink("")}
      />
      <MobileNavbarItem
        Icon={DetailsIcon}
        label="Details"
        href={projectLink("")}
      />
    </nav>
  );
}
