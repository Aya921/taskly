import { useState } from "react";
import { SidebarButton } from "./sidebar_button";
import { SidebarItem } from "./sidebar_item";
import { SidebarLogo } from "./sidebar_logo";
import FileIcon from "../../assets/images/file.svg?react";
import ArrowLeftIcon from "../../assets/images/arrowLeft.svg?react";
import LogoutIcon from "../../assets/images/logout.svg?react";
import { useAuth } from "../../hooks/use_auth";
import { logoutUseCase } from "../../di/auth_di";
import { toast } from "sonner";

import StatisticsIcon from "../../assets/images/statistics.svg?react";

import { RoutesName } from "../../routes/routes_name";
import { Subitems } from "./subitems";

type SidebarProps = {
  onClose?: () => void;
  isMobile: boolean;
};
export function Sidebar({ onClose, isMobile }: Readonly<SidebarProps>) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [openSubItems, setOpenSubItems] = useState(true);

  const handleOpenSubItems = () => {
    setOpenSubItems((prev) => !prev);
  };

  const { logout } = useAuth();

  const handleLogout = async () => {
    const toastId = toast.loading("Logging out...");

    try {
      const response = await logoutUseCase.execute();

      if (response.success) {
        toast.success("Logged out successfully", { id: toastId });
      } else {
        toast.warning(
          "You're signed out on this device, but we couldn't end the session on the server.",
          { id: toastId },
        );
      }
    } catch {
      toast.warning(
        "You're signed out on this device, but we couldn't end the session on the server.",
        { id: toastId },
      );
    } finally {
      logout();
    }
  };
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

      <div className="flex flex-grow flex-col justify-between gap-[14px]">
        <div>
          <SidebarItem
            isCollapsed={isCollapsed}
            icon={<FileIcon className="h-[16px] w-[20px]" />}
            title="Projects"
            href={RoutesName.projects}
            activePaths={[
              RoutesName.projects,
              `${RoutesName.projects}/${RoutesName.addProject}`,
            ]}
          />
          <SidebarItem
            isCollapsed={isCollapsed}
            icon={<StatisticsIcon className="h-[16px] w-[20px]" />}
            title="My Statistics"
            href={"/"}
          />

          {/* subitems */}

          <Subitems
            isCollapsed={isCollapsed}
            openSubItems={openSubItems}
            onOpenSubItems={handleOpenSubItems}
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
            onClick={() => void handleLogout()}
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
