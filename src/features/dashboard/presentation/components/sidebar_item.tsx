type SidebarItemProps = {
  isCollapsed: boolean;
  icon: React.ReactNode;
  title: string;
  href: string;
};
export const SidebarItem = ({
  isCollapsed,
  icon,
  title,
  href,
}: SidebarItemProps) => {
  return (
    <a
      href={href}
      className={`flex h-[40px] items-center gap-[12px] rounded-[4px] bg-background-default p-2 ${isCollapsed ? "" : "w-[244px]"} shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]`}
    >
      {icon}
      <p
        className={`text-body-medium text-primary-default ${isCollapsed ? "hidden" : ""}`}
      >
        {title}
      </p>
    </a>
  );
};
