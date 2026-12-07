import type { UseFormRegisterReturn } from "react-hook-form";
import { useId } from "react";
import { cn } from "../utils/cn";

type TextAreaFieldProps = {
  label: string;
  placeholder: string;
 
  register?: UseFormRegisterReturn<string>;
  error?: string;
  className?: string;
  inputClassName?: string;
  autoComplete?: string;
};
const MAX_LENGTH = 500;

export function TextAreaField({
  label,
  placeholder,
  
  register,
  error,
  className,
  inputClassName,
  autoComplete,
}: Readonly<TextAreaFieldProps>) {
  const inputId = useId();

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-2", className)}>
      <label htmlFor={label} className="text-caption text-palette-012">
        {label}
      </label>
      <div className="relative">
        <textarea
          maxLength={MAX_LENGTH}

          id={inputId}
          placeholder={placeholder}
          autoComplete={autoComplete || "off"}
          className={cn(
            "w-full rounded-lg border bg-palette-002 px-[16px] py-[14px] text-body-large text-palette-007 outline-none min-h-[148px]",
            error ? "border-status-error" : "border-transparent",
            inputClassName,
          )}
          {...register}
        />
      </div>
      <p className="flex justify-end text-caption text-pallette-012">0/{MAX_LENGTH} characters</p>
     
     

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
