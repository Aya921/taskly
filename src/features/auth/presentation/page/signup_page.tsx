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
        titleClassName="text-heading-h2 md:text-[28px] md:leading-[34px] lg:text-heading-h1"
        descriptionClassName="pb-6 md:pb-8 lg:pb-[40px]"
      />

      {/*  form */}

      <SignupForm />

      <p className="pt-6 text-center text-body-medium-2 md:pt-8 lg:pt-[48px]">
        {"Already have account? "}
        <button
          onClick={() => void navigate(RoutesName.login)}
          className="cursor-pointer text-label-medium"
        >
          {"Login"}
        </button>
      </p>
    </>
  );
}
