import { useNavigate } from "react-router";
import ArrowBack from "../../../../../assets/images/arrow_back.svg?react";
import ArrowBackSm from "../../../../../assets/images/arrow_back_sm.svg?react";
import { RoutesName } from "../../../../../routes/routes_name";

export function BackToLoginLink() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => void navigate(RoutesName.login)}
      className="flex cursor-pointer items-center gap-2 self-center lg:gap-1"
    >
      <ArrowBackSm className="lg:hidden" aria-hidden />
      <ArrowBack className="hidden lg:block" aria-hidden />
      <span className="text-body-medium text-primary-default">
        Back to log in
      </span>
    </button>
  );
}
