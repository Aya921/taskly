import { useWatch, type UseFormRegisterReturn } from "react-hook-form";
import { useId } from "react";
import { cn } from "../utils/cn";
import type { Control } from "react-hook-form";
import type { TInitializeNewProjectSchema } from "../../features/dashboard/presentation/types/initialize_new_project_schema";

type TextAreaFieldProps = {
  label: string;
  placeholder: string;
 optional?: boolean;
  register?: UseFormRegisterReturn<string>;
  error?: string;
  className?: string;
  inputClassName?: string;
  autoComplete?: string;
  control?: Control<TInitializeNewProjectSchema>;
};
const MAX_LENGTH = 500;

export function TextAreaField({
  label,
  placeholder,
  optional = false,
  register,
  error,
  className,
  inputClassName,
  autoComplete,
  control,
}: Readonly<TextAreaFieldProps>) {
  const inputId = useId();
  const description=useWatch({control,name:"description"})

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-2", className)}>
     <div className="flex items-center justify-between w-full">
        <label htmlFor={label} className="text-caption text-palette-012">
          {label}
        </label>
        {optional && (
          <span className="text-palette-052 text-caption-2 ">Optional</span>
        )}
      </div>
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
      <p className="flex justify-end text-caption text-pallette-012">{description?.length || 0}/{MAX_LENGTH} characters</p>
     
     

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
