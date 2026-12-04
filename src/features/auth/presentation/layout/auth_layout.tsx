import { Outlet } from "react-router";
import Logo from "../../../../assets/images/logo.svg?react";

export function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background-default">
      <div className="flex h-12 w-full items-center px-4 md:h-14 md:px-6 lg:h-[80px] lg:px-[40px]">
        <Logo></Logo>
      </div>

      <div className="flex flex-1 items-center justify-center pt-1 pb-4 md:pt-2 md:pb-6 lg:pt-[16px] lg:pb-[48px]">
        <div className="flex w-full max-w-[440px] flex-col items-center justify-center rounded-[8px] p-3 md:max-w-[480px] md:p-6 md:shadow-card lg:max-w-[576px] lg:p-[48px]">
          {/* card header */}

          <Outlet />
        </div>
      </div>
    </div>
  );
}
