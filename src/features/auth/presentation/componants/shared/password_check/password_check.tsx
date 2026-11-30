import { PasswordCheckItem } from "./password_check_item";
import { useWatch, type Control } from "react-hook-form";
import type { TSignupSchema } from "../../../types/password_schema";
import { passwordRules } from "../../../types/password_rule_type";

type PasswordCheckProps = {
  control: Control<TSignupSchema>;
};

export function PasswordCheck({ control }: Readonly<PasswordCheckProps>) {
  const password = useWatch({ control: control, name: "password" });

  return (
    <div className="flex flex-col gap-[8px] rounded-[8px] bg-palette-017 p-[16px]">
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
