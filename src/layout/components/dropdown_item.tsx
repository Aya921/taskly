import { SidebarSubItem } from "./sidebar_subitem";
import ArrowLeftIcon from "../../assets/images/arrowLeft.svg?react";
import { Button } from "../../shared/components/button";

type DropdownItemProps = {
  isCollapsed: boolean;
  icon: React.ReactNode;
  title: string;
  subItems?: { title: string; href: string; icon: React.ReactNode }[];
  openSubItems?: boolean;
  onOpenSubItems?: () => void;
};

export const DropdownItem = ({
  isCollapsed,
  icon,
  title,
  subItems,
  openSubItems,
  onOpenSubItems,
}: DropdownItemProps) => {
  return (
    <div className="flex w-full flex-col">
      <div className="flex h-[40px] items-center rounded-[4px]">
        <div className="flex h-full min-w-0 flex-1 items-center gap-[12px] p-2">
          {icon}
          <p
            className={`truncate text-body-medium text-primary-default ${isCollapsed ? "hidden" : ""}`}
          >
            {title}
          </p>
        </div>

        {subItems && !isCollapsed && (
          <Button
            isValid={true}
            type="button"
            onClick={onOpenSubItems}
            aria-expanded={openSubItems}
            aria-label={`Toggle ${title}`}
            className="flex h-full items-center px-2 cursor-pointer"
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


    </div>
  );
};
