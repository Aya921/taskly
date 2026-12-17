import { MobileNavbarItem } from "./mobile_navbar_item";
import DetailsIcon from "../../assets/images/details.svg?react";
import MemberIcon from "../../assets/images/member.svg?react";
import ProjectIcon from "../../assets/images/projects.svg?react";
import TaskIcon from "../../assets/images/task.svg?react";
import EpicsIcon from "../../assets/images/epics.svg?react";
import { generatePath, useMatch } from "react-router";
import { RoutesName } from "../../routes/routes_name";

export function MobileNavbar() {
  const match = useMatch("/project/:projectId/:section/*");
  const projectId = match?.params.projectId;

  const baseUrl = `${RoutesName.projects}/`;

  const mobileNavbarItems = projectId
    ? [
        {
          Icon: EpicsIcon,
          label: "Epics",
          href: generatePath(baseUrl + RoutesName.epics, { projectId }),
        },
        {
          Icon: TaskIcon,
          label: "Tasks",
          href: generatePath(baseUrl + RoutesName.tasks, { projectId }),
        },
        {
          Icon: ProjectIcon,
          label: "Projects",
          href: RoutesName.projects,
          end: true,
        },
        {
          Icon: MemberIcon,
          label: "Members",
          href: generatePath(baseUrl + RoutesName.members, { projectId }),
        },
        {
          Icon: DetailsIcon,
          label: "Details",
          href: generatePath(baseUrl + RoutesName.editProject, { projectId }),
        },
      ]
    : [];

  return (
    <nav
      className={`fixed right-0 bottom-0 left-0 z-40 flex h-[80px] items-center ${projectId ? "justify-between" : "justify-center"} border-t border-palette-003 bg-palette-003 px-[28px]`}
    >
      {projectId ? (
        mobileNavbarItems.map((item) => (
          <MobileNavbarItem key={item.label} {...item} />
        ))
      ) : (
        <MobileNavbarItem
          Icon={ProjectIcon}
          label="Projects"
          href={RoutesName.projects}
          end={true}
        />
      )}
    </nav>
  );
}
