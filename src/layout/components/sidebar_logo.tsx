import LogoIcon from "../../assets/images/logoIcon.svg?react";
import CloseIcon from "../../assets/images/close.svg?react";

type SidebarLogoProps = {
  isCollapsed: boolean;
  onClose?: () => void;
  isMobile: boolean;
};

export const SidebarLogo = ({
  isCollapsed,
  onClose,
  isMobile,
}: SidebarLogoProps) => {
  return (
    <div className="flex items-center justify-between pb-[36px]">
      <button
        className={`rounded[4px] flex h-[40px] items-center gap-[12px] ${isCollapsed ? "" : "w-[244px]"}`}
      >
        <LogoIcon className="h-[20px] w-[18px]" />
        <p
          className={`text-heading-h3 text-primary-default uppercase ${isCollapsed ? "hidden" : ""}`}
        >
          taskly
        </p>
      </button>

      {isMobile && (
        <button onClick={onClose}>
          <CloseIcon className="h-[14px] w-[14px]" />
        </button>
      )}
    </div>
  );
};
