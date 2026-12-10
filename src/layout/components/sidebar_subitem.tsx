import { NavLink } from "react-router";

type SidebarSubItemProps = {
  isCollapsed: boolean;
  icon: React.ReactNode;
  title: string;
  href: string;
};

export const SidebarSubItem = ({
  isCollapsed,
  icon,
  title,
  href,

}: SidebarSubItemProps) => {

  return (
    <NavLink
      to={href}
      title={title}
      className={({ isActive }) =>
        `flex h-[40px] items-center gap-[12px] rounded-full ${
          isCollapsed ? "justify-center" : "px-[16px]"
        } ${isActive ? "bg-palette-003" : ""}`
        
      }
    >
      {icon}
      <p
        className={`truncate text-body-medium text-primary-default ${isCollapsed ? "hidden" : ""}`}
      >
        {title}
      </p>
    </NavLink>
  );
};
