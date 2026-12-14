import type { UseFormRegisterReturn } from "react-hook-form";
import { useId, useState } from "react";
import { cn } from "../utils/cn";

type InputFieldProps = {
  label: string;
  labelClassName?: string;
  placeholder: string;
  hint?: string;
  register?: UseFormRegisterReturn<string>;
  type?: "text" | "email" | "password";
  isConfirmPassword?: boolean;
  error?: string;
  className?: string;
  inputClassName?: string;
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
};

export function InputField({
  label,
  placeholder,
  labelClassName,
  hint,
  register,
  type = "text",
  isConfirmPassword = false,
  error,
  className,
  inputClassName,
  autoComplete,
  required = false,
}: Readonly<InputFieldProps>) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPassword ? "text" : type;
  const inputId = useId();

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-[6px]", className)}>
      <label
        htmlFor={label}
        className={cn("text-caption text-palette-012", labelClassName)}
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-red-700">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <input
          type={inputType}

          id={inputId}
          placeholder={placeholder}
          autoComplete={autoComplete || "off"}
          className={cn(
            "w-full rounded-lg border bg-palette-002 px-[16px] py-[14px] text-body-large text-palette-007 outline-none",
            error ? "border-status-error" : "border-transparent",
            inputClassName,
          )}
          {...register}
        />
        {type == "password" && !isConfirmPassword && (
          <button
            type="button"
            aria-label={"show password"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((prev) => !prev)}
            className="material-symbols-outlined absolute right-[12px] h-[15px] w-[22px] py-[16px] text-palette-007"
          >
            {showPassword ? "visibility_off" : "visibility"}
          </button>
        )}
      </div>
      {hint && <p className="text-caption-2 text-palette-041">{hint}</p>}

      {error && (
        <div className="flex items-center gap-[8px]">
          <span className="material-symbols-outlined text-[14px] text-status-error">
            error
          </span>
          <p className="text-body-small text-status-error">{error}</p>
        </div>
      )}
    </div>
  );
}
