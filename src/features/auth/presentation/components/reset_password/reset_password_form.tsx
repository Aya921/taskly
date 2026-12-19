import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { resetPasswordUseCase } from "../../../../../di/auth_di";
import { Button } from "../../../../../shared/components/button";
import { InputField } from "../../../../../shared/components/input_field";
import { RoutesName } from "../../../../../routes/routes_name";
import { RECOVERY_TOKEN_KEY } from "../../../constants/recovery_token";
import {
  resetPasswordSchema,
  type TResetPasswordSchema,
} from "../../types/reset_password_schema";
import { PasswordCheck } from "../shared/password_check/password_check";
import { BackToLoginLink } from "../forget_password/back_to_login_link";
import { useEffect, useState } from "react";
import { useCountdown } from "../../hooks/use_countdown";

export function ResetPasswordForm() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const { secondsLeft, start } = useCountdown(0);

  const {
    register,
    handleSubmit,
    control,
    getValues,
    trigger,
    formState: { errors, isValid, isSubmitting },
  } = useForm<TResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (!success) return;

    toast.success(
      `Password updated successfully. Redirecting to login in ${secondsLeft}...`,
      { id: "reset-success", duration: Infinity },
    );

    if (secondsLeft === 0) {
      toast.dismiss("reset-success");
      void navigate(RoutesName.login, { replace: true });
    }
  }, [success, secondsLeft, navigate]);

  const submitForm: SubmitHandler<TResetPasswordSchema> = async (data) => {
    try {
      const response = await resetPasswordUseCase.execute({
        password: data.password,
      });

      if (response.success) {
        sessionStorage.removeItem(RECOVERY_TOKEN_KEY);
        setSuccess(true);
        start(3);
      } else {
        toast.error(
          response.error ??
            "Something went wrong while updating your password. Please try again later.",
          { id: 0 },
        );
      }
    } catch {
      toast.error("We couldn't update your password. Please try again.", {
        id: 0,
      });
    }
  };

  return (
    <form
      className="flex w-full flex-col gap-4 lg:gap-6"
      onSubmit={handleSubmit(submitForm)}
    >
      <InputField
        label="New Password"
        labelClassName="text-palette-001"
        placeholder="••••••••"
        type="password"
        register={register("password", {
          onChange: () => {
            if (getValues("confirmPassword")) {
              void trigger("confirmPassword");
            }
          },
        })}
        error={errors.password?.message}
        autoComplete="new-password"
        className="gap-1.5 lg:gap-2"
        inputClassName="rounded-[8px] py-3.5 lg:h-12 lg:py-[13px]"
      />

      <InputField
        label="Confirm Password"
        labelClassName="text-palette-001"
        placeholder="••••••••"
        type="password"
        register={register("confirmPassword")}
        isConfirmPassword
        error={errors.confirmPassword?.message}
        autoComplete="new-password"
        className="gap-1.5 lg:gap-2"
        inputClassName="rounded-[8px] py-3.5 lg:h-12 lg:py-[13px]"
      />

      <PasswordCheck
        control={control}
        className="gap-[7.5px] p-3 lg:gap-[7.5px] lg:p-4"
      />

      <Button
        isValid={isValid && !success}
        type="submit"
        loading={isSubmitting}
        className="h-auto min-h-[48px] w-full rounded-[2px] bg-linear-to-b from-[#003D9B] to-[#0052CC] py-3.5 text-label-large shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] lg:min-h-[56px]"
      >
        Update Password
      </Button>

      <div className="flex justify-center">
        <BackToLoginLink />
      </div>
    </form>
  );
}
