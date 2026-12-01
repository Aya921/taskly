import { Outlet } from "react-router";
import Logo from "../../../../assets/images/logo.svg?react";

export function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background-default">
      <div className="flex h-[80px] w-full items-center px-[24px] md:px-[40px]">
        <Logo></Logo>
      </div>

      <div className="flex flex-1 items-center justify-center pt-[16px] pb-[48px]">
        <div className="flex w-full max-w-[576px] flex-col items-center justify-center rounded-[8px] p-[24px] md:p-[48px] md:shadow-card">
          {/* card header */}

          <Outlet />
        </div>
      </div>
    </div>
  );
}
