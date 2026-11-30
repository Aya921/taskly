import { HeaderWithDescription } from "../../../../shared/components/header_with_description";
import { SignupForm } from "../componants/signup/signup_form";





export function SignupPage() {
  return (
    <>
      <HeaderWithDescription
        title={"Create your workspace"}
        description={
          "Join the curated environment for institutional trust and task precision."
        }
      />

      {/*  form */}

      <SignupForm />

      <p className="pt-[48px] text-body-medium-2">
        {"Already have account? "}
        <button className="cursor-pointer text-label-medium">{"Login"}</button>
      </p>
    </>
  );
}
