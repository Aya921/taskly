type SidebarButtonProps = {
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  titleClassName?: string;
  isCollapsed: boolean;
};
export const SidebarButton = ({ onClick, icon, title, titleClassName, isCollapsed }: SidebarButtonProps) => {
  return (
    <button
              onClick={onClick}
              className="rounded[4px] flex items-center gap-[12px] p-[10px]"
            >
              {icon}
              <p
                className={`text-body-medium  ${titleClassName} ${isCollapsed ? "hidden" : ""}`}
              >
                {title}
              </p>
            </button>
  );
};