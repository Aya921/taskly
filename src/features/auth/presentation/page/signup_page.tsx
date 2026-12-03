import { RoutesName } from "../../../../routes/routes_name";
import { HeaderWithDescription } from "../../../../shared/components/header_with_description";
import { SignupForm } from "../components/signup/signup_form";
import { useNavigate } from "react-router";

export function SignupPage() {
  const navigate = useNavigate();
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
        <button onClick={() => void navigate(RoutesName.login)} className="cursor-pointer text-label-medium">{"Login"}</button>
      </p>
    </>
  );
}
