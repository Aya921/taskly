import { useState } from "react";
import { SidebarButton } from "./sidebar_button";
import { SidebarItem } from "./sidebar_item";
import { SidebarLogo } from "./sidebar_logo";
import FileIcon from "../../../../assets/images/file.svg?react";
import ArrowLeftIcon from "../../../../assets/images/arrowLeft.svg?react";
import LogoutIcon from "../../../../assets/images/logout.svg?react";
import { useAuth } from "../../../../hooks/use_auth";


type SidebarProps = {
  onClose?: () => void;
  isMobile: boolean;
};
export function Sidebar({ onClose, isMobile }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const { logout } = useAuth();
  return (
    <aside className="flex flex-col justify-between bg-palette-003 p-[16px]">
  
        <SidebarLogo isCollapsed={isCollapsed} onClose={onClose} isMobile={isMobile} />
       
    

      <div className="flex flex-grow flex-col justify-between gap-[14px] overflow-y-auto">
        <div>
          <SidebarItem
            isCollapsed={isCollapsed}
            icon={<FileIcon className="h-[16px] w-[20px]" />}
            title="Projects"
            href="/projects"
          />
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
