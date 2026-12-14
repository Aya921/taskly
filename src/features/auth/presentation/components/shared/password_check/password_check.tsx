import { PasswordCheckItem } from "./password_check_item";
import {
  useWatch,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { passwordRules } from "../../../types/password_rule_type";
import { cn } from "../../../../../../shared/utils/cn";

type PasswordCheckProps<T extends FieldValues> = {
  control: Control<T>;
  name?: Path<T>;
  className?: string;
};

export function PasswordCheck<T extends FieldValues>({
  control,
  name = "password" as Path<T>,
  className,
}: Readonly<PasswordCheckProps<T>>) {
  const password = useWatch({ control, name }) as string | undefined;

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
            isValid={rule.validate(password ?? "")}
          />
        );
      })}
    </div>
  );
}
