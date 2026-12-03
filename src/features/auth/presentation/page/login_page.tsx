import { HeaderWithDescription } from "../../../../shared/components/header_with_description";
import { LoginForm } from "../componants/login/login_form";
import { useNavigate } from "react-router";
import { RoutesName } from "../../../../routes/routes_name";

export function LoginPage() {
  const navigate = useNavigate();
  return (
    <>
      <HeaderWithDescription
        title={"Welcome Back"}
        description={"Please enter your details to access your workspace"}
      />

      {/*  form */}

      <LoginForm />

      <p className="pt-[48px] text-body-medium-2">
        {"Don't have an account? "}
        <button
          className="cursor-pointer text-label-medium"
          onClick={() => navigate(RoutesName.signup)}
        >
          {"Sign Up"}
        </button>
      </p>
    </>
  );
}
