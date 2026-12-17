import CheckSuccess from "../../../../../assets/images/check_success.svg?react";
import { formatCountdown } from "../../utils/format_countdown";

const MAX_RETRY_NUMBER = 3;
type ForgetPasswordSuccessAlertProps = {
  secondsLeft: number;
  retryNumber: number;
};

export function ForgetPasswordSuccessAlert({
  
  secondsLeft,
  retryNumber,
}: Readonly<ForgetPasswordSuccessAlertProps>) {
 

  return (
    <div className="w-full rounded-[4px] bg-palette-054 p-4 backdrop-blur-[6px]">
      <div className="flex items-start gap-3">
        <CheckSuccess className="shrink-0" aria-hidden />
        <p className="text-body-small text-palette-044">
          If an account exists with this email, we&apos;ve sent a password reset
          link.
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-palette-055 pt-[13px]">
        <p className="text-caption text-palette-056">Didn't receive email?</p>

        <p className="gap-2 text-caption text-primary-default">
        {secondsLeft>0&& `Resend in ${formatCountdown(secondsLeft)}`}
          <span className="text-caption text-palette-056">
            {` (You have tried ${retryNumber} times of ${MAX_RETRY_NUMBER})`}
          </span>
        </p>
      </div>
    </div>
  );
}
