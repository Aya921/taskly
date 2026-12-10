import { NavLink, matchPath, useLocation } from "react-router";

type SidebarItemProps = {
  isCollapsed: boolean;
  icon: React.ReactNode;
  title: string;
  href: string;
  activePaths?: string[];
};

export const SidebarItem = ({ isCollapsed, icon, title, href, activePaths }: SidebarItemProps) => {
  const { pathname } = useLocation();

  const customActive = activePaths?.some((path) => matchPath({ path, end: true }, pathname));
  console.log(pathname)
  console.log(activePaths)
  console.log("customActive",customActive)

  return (
    <div className="flex w-full flex-col">
      <div className="flex h-[40px] items-center rounded-[4px]">
        <NavLink
          to={href}
          title={title}
          className={({ isActive }) => {
            const active = activePaths ? customActive : isActive;
            console.log("active",active)
            return `flex h-full min-w-0 flex-1 items-center gap-[12px] p-2 ${active ? "bg-background-default" : ""}`;
          }}
        >
          {icon}
          <p className={`truncate text-body-medium text-primary-default ${isCollapsed ? "hidden" : ""}`}>
            {title}
          </p>
        </NavLink>
      </div>
    </div>
  );
};