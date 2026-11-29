import { InputField } from "../../../../../shared/components/input_field";
import { PasswordCheck } from "../shared/password_check/password_check";

export function SignupForm() {
  return (
    <div className="flex flex-col gap-[24px] w-full">
      <InputField
        label="Name"
        placeholder="Enter your name"
        hint="3-50 characters, letters only."
      />
      <InputField label="Email" placeholder="yourname@company.com" />
      <InputField
        label="JOB TITLE (OPTIONAL)"
        placeholder="e.g. Project Manager"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField label="Password" placeholder="Password" />
        <InputField
          label="Confirm Password"
          placeholder="Repeat your password"
        />
      </div>

      <PasswordCheck />

      <button className="w-full rounded-[8px]  py-[12px] bg-linear-to-r from-[#003D9B] to-[#0052CC] text-label-large text-background-default">
        Create Account
      </button>


    </div>
  );
}
