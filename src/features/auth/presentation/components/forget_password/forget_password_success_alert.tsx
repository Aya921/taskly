import CheckSuccess from "../../../../../assets/images/check_success.svg?react";
import { Button } from "../../../../../shared/components/button";
import { formatCountdown } from "../../utils/format_countdown";


type ForgetPasswordSuccessAlertProps = {
  onResend: () => void;
  secondsLeft: number;

};

export function ForgetPasswordSuccessAlert({
  onResend,
  secondsLeft,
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
        <Button
          type="button"
          onClick={onResend}
          isValid={secondsLeft === 0}
          className="text-caption text-primary-default"
        >
          {`Resend in ${formatCountdown(secondsLeft)}`}
        </Button>
      </div>
    </div>
  );
}
