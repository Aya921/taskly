import { Outlet } from "react-router";
import Logo from "../../../../assets/images/logo.svg?react";

export function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-background-default">
      <div className="flex h-[80px] w-full items-center px-[24px] md:px-[40px]">
        <Logo></Logo>
      </div>

      <div className="flex items-center justify-center pt-[16px] pb-[48px]">
        <div className="flex w-full max-w-[576px] flex-col items-center justify-center p-[24px] md:p-[48px] md:shadow-card">
          {/* card header */}

          <Outlet />
        </div>
      </div>
    </div>
  );
}
