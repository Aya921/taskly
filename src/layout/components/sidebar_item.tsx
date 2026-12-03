import { Link } from "react-router";
import { SidebarSubItem } from "./sidebar_subitem";
import ArrowLeftIcon from "../../assets/images/arrowLeft.svg?react";

type SidebarItemProps = {
  isCollapsed: boolean;
  icon: React.ReactNode;
  title: string;
  href: string;
  subItems?: { title: string; href: string; icon: React.ReactNode }[];
  openSubItems?: boolean;
  onOpenSubItems?: () => void;
};

export const SidebarItem = ({
  isCollapsed,
  icon,
  title,
  href,
  subItems,
  openSubItems,
  onOpenSubItems,
}: SidebarItemProps) => {
  return (
    <div className={`flex flex-col ${isCollapsed ? "" : "w-[244px]"}`}>
      <div className="flex h-[40px] items-center rounded-[4px]">
        <Link
          to={href}
          className="flex h-full min-w-0 flex-1 items-center gap-[12px] p-2"
        >
          {icon}
          <p
            className={`truncate text-body-medium text-primary-default ${isCollapsed ? "hidden" : ""}`}
          >
            {title}
          </p>
        </Link>

        {subItems && !isCollapsed && (
          <button
            type="button"
            onClick={onOpenSubItems}
            aria-expanded={openSubItems}
            aria-label={`Toggle ${title}`}
            className="flex h-full items-center px-2"
          >
            <ArrowLeftIcon
              className={`h-[12px] w-[12px] ${openSubItems ? "rotate-90" : "-rotate-90"}`}
            />
          </button>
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
