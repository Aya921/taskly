import { Outlet } from "react-router";
import Logo from "../../../../assets/images/logo.svg?react";



export function AuthLayout() {
  return (
    <div className="w-full min-h-screen bg-background-default ">
      <div className="px-[24px] md:px-[40px]  w-full h-[80px] flex items-center ">
        <Logo></Logo>
      </div>

      <div className="flex items-center justify-center pt-[16px] pb-[48px] ">
        <div className="flex items-center justify-center w-full max-w-[576px] flex-col p-[24px] md:p-[48px] md:shadow-card">
          {/* card header */}

        <Outlet/>
        </div>
      </div>
    </div>
  );
}
