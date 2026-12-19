import FolderIcon from "../../assets/images/folder.svg?react";
import EpicsIcon from "../../assets/images/epics.svg?react";
import TaskIcon from "../../assets/images/task.svg?react";
import MemberIcon from "../../assets/images/member.svg?react";
import DetailsIcon from "../../assets/images/details.svg?react";
import { generatePath, useMatch } from "react-router";
import { RoutesName } from "../../routes/routes_name";
import { DropdownItem } from "./dropdown_item";
type SubitemsProps = {
  isCollapsed: boolean;
  openSubItems: boolean;
  onOpenSubItems: () => void;
};
export function Subitems({
  isCollapsed,
  openSubItems,
  onOpenSubItems,
}: Readonly<SubitemsProps>) {
  const match = useMatch("/project/:projectId/:section/*");
  const projectId = match?.params.projectId;
  const section = match?.params.section;
  const baseUrl = `${RoutesName.projects}/`;
  if (!projectId || !section) return null;

  return (
    <div className="my-[26px] border-t border-palette-010 py-4">
      <DropdownItem
        isCollapsed={isCollapsed}
        icon={<FolderIcon className="h-[20px] w-[20px]" />}
        title="My Active Projects"
        projectId={projectId}
        openSubItems={openSubItems}
        onOpenSubItems={onOpenSubItems}
        subItems={[
          {
            title: "Epics",
            href: generatePath(baseUrl + RoutesName.epics, { projectId }),
            icon: <EpicsIcon />,
          },
          {
            title: "Tasks",
            href: generatePath(baseUrl + RoutesName.tasks, { projectId }),
            icon: <TaskIcon />,
          },
          {
            title: "Members",
            href: generatePath(baseUrl + RoutesName.members, { projectId }),
            icon: <MemberIcon />,
          },
          {
            title: "Details",
            href: generatePath(baseUrl + RoutesName.editProject, { projectId }),
            icon: <DetailsIcon />,
          },
        ]}
      />
    </div>
  );
}
