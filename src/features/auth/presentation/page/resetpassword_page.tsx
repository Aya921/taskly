import { HeaderWithDescription } from "../../../../shared/components/header_with_description";
import { ResetPasswordForm } from "../components/reset_password/reset_password_form";
import { useRecoveryToken } from "../hooks/use_recovery_token";

export function ResetPasswordPage() {
  useRecoveryToken();
  return (
    <div className="relative flex w-full flex-col items-center rounded-[8px] border border-palette-006 bg-background-default p-8 shadow-card backdrop-blur-[12px] lg:items-start lg:p-12">
      <HeaderWithDescription
        title="Create a New Password"
        description="Create a new, strong password to secure your workstation access."
        className="w-full text-center lg:text-left"
        titleClassName="text-heading-h2"
        descriptionClassName="mx-auto max-w-[320px] pb-8 pt-2 text-palette-001 lg:mx-0 lg:max-w-none lg:pb-6 lg:pt-2"
      />

      <ResetPasswordForm  />
    </div>
  );
}
