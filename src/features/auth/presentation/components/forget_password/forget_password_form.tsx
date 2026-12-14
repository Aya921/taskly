import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Button } from "../../../../../shared/components/button";
import { InputField } from "../../../../../shared/components/input_field";
import {
  forgetPasswordSchema,
  type TForgetPasswordSchema,
} from "../../types/forget_password_schema";
import { BackToLoginLink } from "./back_to_login_link";


type ForgetPasswordFormProps = {
  handleResendEmail: (email: string) => Promise<void>;
  secondsLeft: number;
  submittedEmail: string | null;
};
export function ForgetPasswordForm({
  handleResendEmail,
  submittedEmail,
  secondsLeft,
}: Readonly<ForgetPasswordFormProps>) {
 
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitting },
  } = useForm<TForgetPasswordSchema>({
    resolver: zodResolver(forgetPasswordSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
    },
  });

    const email = watch("email");
    const isSubmitSameEmail=email.trim().toLowerCase() === submittedEmail?.trim().toLowerCase();

  const submitForm: SubmitHandler<TForgetPasswordSchema> = async (data) => {
    await handleResendEmail(data.email);
  };

  return (
    <form
      className="flex w-full flex-col gap-4 lg:gap-6"
      onSubmit={handleSubmit(submitForm)}
    >
      <InputField
        label="Email address"
        labelClassName="text-palette-001"
        placeholder="Enter your email"
        register={register("email")}
        error={errors.email?.message}
        type="email"
        autoComplete="email"
        className="gap-1.5 lg:gap-2"
        inputClassName="rounded-[2px] border-palette-006 py-3.5 lg:h-12 lg:rounded-[4px] lg:py-[14px]"
      />

      <Button
        isValid={(isValid && !isSubmitSameEmail) || secondsLeft === 0}
        type="submit"
        loading={isSubmitting}
        className="h-auto w-full rounded-[2px] bg-linear-to-br from-[#003D9B] to-[#0052CC] py-3.5 text-label-medium shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] lg:h-12 lg:rounded-[4px] lg:bg-linear-to-b lg:py-0 lg:text-label-large"
      >
        Send Reset Link
      </Button>

      <div className="flex justify-center pt-6 lg:pt-0">
        <BackToLoginLink />
      </div>
    </form>
  );
}
