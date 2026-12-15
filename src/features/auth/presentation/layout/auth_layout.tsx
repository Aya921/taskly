import { Outlet, useLocation } from "react-router";
import Logo from "../../../../assets/images/logo.svg?react";
import { RoutesName } from "../../../../routes/routes_name";
import { cn } from "../../../../shared/utils/cn";

export function AuthLayout() {
  const { pathname } = useLocation();
  const isForgetPassword = pathname === RoutesName.forgetPassword;
  const isResetPassword = pathname.includes(RoutesName.resetPassword);
  const usesOwnCard = isForgetPassword || isResetPassword;


  return (
    <div className="flex min-h-screen w-full flex-col bg-background-default">
      <div className="flex h-12 w-full items-center px-4 md:h-14 md:px-6 lg:h-[80px] lg:px-[40px]">
        <Logo />
      </div>

      <div className="flex flex-1 items-center justify-center pt-1 pb-4 md:pt-2 md:pb-6 lg:pt-[16px] lg:pb-[48px]">
        <div
          className={cn(
            "flex w-full flex-col items-center justify-center ",
            isForgetPassword && "max-w-[448px] gap-6 px-6 md:px-0",
            isResetPassword && "max-w-[512px] px-6 md:px-0",
            !usesOwnCard &&
              "max-w-[440px] rounded-[8px] p-3 md:max-w-[480px] md:p-6 md:shadow-card lg:max-w-[576px] lg:p-[48px]",
          )}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
}
