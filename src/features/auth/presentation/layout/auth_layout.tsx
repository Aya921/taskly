import Logo from "../../../../assets/images/logo.svg?react";
import { HeaderWithDescription } from "../../../../shared/components/header_with_description";
import { SignupForm } from "../componants/signup/signup_form";
type AuthLayoutProps = {
  children: React.ReactNode;
};

export function AuthLayout() {
  return (
    <div className="w-full min-h-screen bg-background-default ">
      <div className="px-[24px] md:px-[40px]  w-full h-[80px] flex items-center ">
        <Logo></Logo>
      </div>

      <div className="flex items-center justify-center pt-[16px] pb-[48px] ">
        <div className="flex items-center justify-center w-full max-w-[576px] flex-col p-[24px] md:p-[48px] md:shadow-card">
          {/* card header */}

          <HeaderWithDescription
            title={"Create your workspace"}
            description={"Join the curated environment for institutional trust and task precision."}
          />

          {/*  form */}

          <SignupForm />

          <p className="text-body-medium-2 pt-[48px]">
            {"Already have account? "}
            <button className="text-label-medium cursor-pointer">{"Login"}</button>
          </p>
        </div>
      </div>
    </div>
  );
}
