import { SidebarSubItem } from "./sidebar_subitem";
import ArrowLeftIcon from "../../assets/images/arrowLeft.svg?react";
import { Button } from "../../shared/components/button";
import { FlySubitems } from "./fly_subitems";
import { useState } from "react";
import { useProjects } from "../../features/dashboard/presentation/hooks/use_projects";

type DropdownItemProps = {
  isCollapsed: boolean;
  icon: React.ReactNode;
  title: string;
  subItems?: { title: string; href: string; icon: React.ReactNode }[];
  openSubItems?: boolean;
  onOpenSubItems?: () => void;
  projectId: string;
};

export const DropdownItem = ({
  isCollapsed,
  icon,
  title,
  subItems,
  openSubItems,
  onOpenSubItems,
  projectId,
}: DropdownItemProps) => {
  const [openFlyout, setOpenFlyout] = useState(false);
  const { projects } = useProjects();
  const project = projects.find((project) => project.id === projectId);
  return (
    <div className="relative flex w-full flex-col">
      <div className="flex h-[48px] items-center justify-between rounded-[4px] bg-palette-002 p-3 text-label-medium">
        <button
          onClick={() => {
            if (isCollapsed) setOpenFlyout((prev) => !prev);
          }}
          className="flex h-full min-w-0 flex-1 cursor-pointer items-center justify-between gap-[12px]"
        >
          {icon}
          <p
            className={`truncate text-primary-default ${isCollapsed ? "hidden" : ""}`}
          >
            {project?.name}
          </p>
        </button>

        {subItems && !isCollapsed && (
          <Button
            isValid={true}
            type="button"
            onClick={onOpenSubItems}
            aria-expanded={openSubItems}
            aria-label={`Toggle ${title}`}
            className="flex h-full cursor-pointer items-center px-2"
          >
            <ArrowLeftIcon
              className={`h-[12px] w-[12px] ${openSubItems ? "rotate-90" : "-rotate-90"}`}
            />
          </Button>
        )}
      </div>

      {/* will handle the case of isCollapsed and subitems be flyout latter */}

      {subItems && openSubItems && !isCollapsed && (
        <div
          className={`flex flex-col gap-[4px] bg-background-default py-[8px] ${isCollapsed ? "" : "px-3"}`}
        >
          {subItems.map((subItem) => (
            <SidebarSubItem
              key={subItem.href}

              isCollapsed={isCollapsed}
              icon={subItem.icon}
              title={subItem.title}
              href={subItem.href}
            />
          ))}
        </div>
      )}
      {subItems && openFlyout && isCollapsed && (
        <div
          className={`absolute top-0 left-full z-50 ml-4 flex min-w-[246px] flex-col gap-[4px] rounded-tr-xl rounded-br-xl rounded-bl-xl bg-palette-002 p-2`}
        >
          {subItems.map((subItem) => (
            <FlySubitems
              key={subItem.href}
              icon={subItem.icon}
              title={subItem.title}
              href={subItem.href}
            />
          ))}
        </div>
      )}
    </div>
  );
};
