import MenuIcon from "../../../../assets/images/menu.svg?react";

import { useAuth } from "../../../../hooks/use_auth";
import { useResponsive } from "../../../../hooks/use_responsive";
import { getInitialLetter } from "../../../../utils/get_initial_letter";

type LayoutHeaderProps = {
  onMenuClick?: () => void;
};

export const LayoutHeader = ({ onMenuClick }: LayoutHeaderProps) => {
  const { userData } = useAuth();
  const { isMobile } = useResponsive();

  return (
    <header
      className={`flex items-center border-b border-palette-010 px-[24px] py-[12px] h-[80px]  ${
        isMobile
          ? "justify-between "
          : "justify-end  bg-background-default"
      }`}
    >
      {isMobile && (
        <div className="flex items-center gap-4">
          <button type="button" onClick={onMenuClick} aria-label="Open menu">
            <MenuIcon />
          </button>
          <p className="text-heading-h3 uppercase text-primary-default">taskly</p>
        </div>
      )}

      <div className="flex items-center gap-4">
        {!isMobile && (
          <div className="flex flex-col text-label-medium text-primary-default">
            <p>{userData?.name}</p>
            <p>{userData?.jobTitle}</p>
          </div>
        )}

        <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[8px] bg-primary-default text-label-large text-background-default">
          {getInitialLetter(userData?.name || "")}
        </div>
      </div>
    </header>
  );
};