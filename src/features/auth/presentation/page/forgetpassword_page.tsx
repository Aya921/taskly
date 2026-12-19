import { HeaderWithDescription } from "../../../../shared/components/header_with_description";
import { ForgetPasswordForm } from "../components/forget_password/forget_password_form";
import { ForgetPasswordSuccessAlert } from "../components/forget_password/forget_password_success_alert";
import { useResendEmail } from "../hooks/use_resend_email";

export function ForgetPasswordPage() {
  const { handleResend, submittedEmail, secondsLeft, retryNumber } =
    useResendEmail();

  return (
    <>
      <div className="relative flex w-full flex-col items-center rounded-[8px] bg-background-default p-8 shadow-card lg:items-start lg:gap-8 lg:border lg:border-palette-006 lg:p-[41px]">
        <HeaderWithDescription
          title="Forgot password?"
          description="No worries, we'll send you reset instructions."
          className="w-full text-center lg:text-left"
          titleClassName="text-heading-h2 lg:text-heading-h1"
          descriptionClassName="mx-auto max-w-[278px] pb-8 pt-2 text-palette-001 lg:mx-0 lg:max-w-none lg:pb-0 lg:pt-[7px]"
        />

        <ForgetPasswordForm
          handleResendEmail={handleResend}
          retryNumbers={retryNumber}
          secondsLeft={secondsLeft}
        />
      </div>

      {submittedEmail && (
        <div className="w-full lg:border-t lg:border-palette-040">
          <ForgetPasswordSuccessAlert
            retryNumber={retryNumber}
            secondsLeft={secondsLeft}
          />
        </div>
      )}
    </>
  );
}
