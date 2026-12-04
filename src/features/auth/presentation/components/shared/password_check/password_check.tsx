import { PasswordCheckItem } from "./password_check_item";
import { useWatch, type Control } from "react-hook-form";
import type { TSignupSchema } from "../../../types/signup_schema";
import { passwordRules } from "../../../types/password_rule_type";
import { cn } from "../../../../../../shared/utils/cn";

type PasswordCheckProps = {
  control: Control<TSignupSchema>;
  className?: string;
};

export function PasswordCheck({
  control,
  className,
}: Readonly<PasswordCheckProps>) {
  const password = useWatch({ control: control, name: "password" });

  return (
    <div
      className={cn(
        "flex flex-col gap-[8px] rounded-[8px] bg-palette-017 p-[16px]",
        className,
      )}
    >
      {passwordRules.map((rule) => {
        return (
          <PasswordCheckItem
            key={rule.label}
            rule={rule.label}
            isValid={rule.validate(password)}
          />
        );
      })}
    </div>
  );
}
