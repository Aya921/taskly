import { useState } from "react";
import { SidebarButton } from "./sidebar_button";
import { SidebarItem } from "./sidebar_item";
import { SidebarLogo } from "./sidebar_logo";
import FileIcon from "../../assets/images/file.svg?react";
import ArrowLeftIcon from "../../assets/images/arrowLeft.svg?react";
import LogoutIcon from "../../assets/images/logout.svg?react";
import { useAuth } from "../../hooks/use_auth";
import EpicsIcon from "../../assets/images/epics.svg?react";
import TaskIcon from "../../assets/images/task.svg?react";
import MemberIcon from "../../assets/images/member.svg?react";
import DetailsIcon from "../../assets/images/details.svg?react";
import StatisticsIcon from "../../assets/images/statistics.svg?react";
import FolderIcon from "../../assets/images/folder.svg?react";
import { RoutesName } from "../../routes/routes_name";

type SidebarProps = {
  onClose?: () => void;
  isMobile: boolean;
};
export function Sidebar({ onClose, isMobile }: Readonly<SidebarProps>) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [openSubItems, setOpenSubItems] = useState(false);

  const { logout } = useAuth();
  return (
    <aside
      className={`flex shrink-0 flex-col justify-between bg-palette-003 p-[16px] ${
        isCollapsed ? "w-[80px]" : "w-[256px]"
      }`}
    >
      <SidebarLogo
        isCollapsed={isCollapsed}
        onClose={onClose}
        isMobile={isMobile}
      />

      <div className="flex flex-grow flex-col justify-between gap-[14px] overflow-y-auto">
        <div>
          <SidebarItem
            isCollapsed={isCollapsed}
            icon={<FileIcon className="h-[16px] w-[20px]" />}
            title="Projects"
            href={RoutesName.addProject}
          />
          <SidebarItem
            isCollapsed={isCollapsed}
            icon={<StatisticsIcon className="h-[16px] w-[20px]" />}
            title="My Statistics"
            href="/projects"
          />

          {/* subitems */}

          <div className="my-[26px] border-t border-palette-010 py-4">
            <SidebarItem
              isCollapsed={isCollapsed}
              icon={<FolderIcon className="h-[20px] w-[20px]" />}
              title="My Active Projects"
              href="/projects"
              openSubItems={openSubItems}
              onOpenSubItems={() => setOpenSubItems((prev) => !prev)}
              subItems={[
                { title: "Epics", href: `/`, icon: <EpicsIcon /> },
                { title: "Tasks", href: `/`, icon: <TaskIcon /> },
                { title: "Members", href: `/`, icon: <MemberIcon /> },
                { title: "Details", href: `/`, icon: <DetailsIcon /> },
              ]}
            />
          </div>
        </div>

        <div>
          <SidebarButton
            onClick={() => setIsCollapsed((prev) => !prev)}
            icon={
              <ArrowLeftIcon
                className={`h-[20px] w-[12px] ${isCollapsed ? "rotate-180" : ""}`}
              />
            }
            title="Collapse"
            titleClassName={`text-body-medium text-primary-default`}
            isCollapsed={isCollapsed}
          />

          <SidebarButton
            onClick={logout}
            icon={<LogoutIcon className="h-[18px] w-[18px]" />}
            title="Logout"
            titleClassName={`text-body-medium text-status-error`}
            isCollapsed={isCollapsed}
          />
        </div>
      </div>
    </aside>
  );
}
