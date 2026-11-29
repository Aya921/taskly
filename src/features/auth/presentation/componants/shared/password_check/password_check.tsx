import { PasswordCheckItem } from "./password_check_item";

export function PasswordCheck() {
  return (
    <div className="flex flex-col gap-[8px] rounded-[8px] bg-palette-017 p-[16px]">
      <PasswordCheckItem rule="At least 8 characters" />
      <PasswordCheckItem rule="One uppercase, lowercase, and digit" />
      <PasswordCheckItem rule="One special character" />
    </div>
  );
}
