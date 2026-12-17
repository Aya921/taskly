import { InputField } from "../../../../../shared/components/input_field";
import { PasswordCheck } from "../shared/password_check/password_check";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, type TSignupSchema } from "../../types/signup_schema";
import { Button } from "../../../../../shared/components/button";
import { registerUseCase } from "../../../../../di/auth_di";
import { toast } from "sonner";
import { RoutesName } from "../../../../../routes/routes_name";
import { useNavigate } from "react-router";

export function SignupForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid, isSubmitting },
  } = useForm<TSignupSchema>({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      jobTitle: "",
    },
  });

  const submitForm: SubmitHandler<TSignupSchema> = async (data) => {
    try {
      const response = await registerUseCase.execute(data);

      if (response.success) {
        void navigate(RoutesName.login);
      } else {
        toast.error(
          response.error ??
            "Something went wrong while signing up. Please try again later.",
        );
      }
    } catch {
      toast.error("We couldn't complete your signup. Please try again.");
    }
  };

  return (
    <form
      className="flex w-full flex-col gap-4 md:gap-5 lg:gap-[24px]"
      onSubmit={handleSubmit(submitForm)}
    >
      <InputField
        label="Name"
        placeholder="Enter your name"
        hint="3-50 characters, letters only."
        register={register("name")}
        error={errors.name?.message}
        inputClassName="py-2.5 text-sm lg:py-[14px] lg:text-body-large"
        autoComplete="name"
      />
      <InputField
        label="Email"
        placeholder="yourname@company.com"
        register={register("email")}
        error={errors.email?.message}
        inputClassName="py-2.5 text-sm lg:py-[14px] lg:text-body-large"
        autoComplete="email"
      />
      <InputField
        label="JOB TITLE (OPTIONAL)"
        placeholder="e.g. Project Manager"
        register={register("jobTitle")}
        error={errors.jobTitle?.message}
        inputClassName="py-2.5 text-sm lg:py-[14px] lg:text-body-large"
        autoComplete="job-title"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputField
          label="Password"
          placeholder="Password"
          type="password"
          register={register("password")}
          error={errors.password?.message}
          inputClassName="py-2.5 text-sm lg:py-[14px] lg:text-body-large"
          autoComplete="new-password"
        />
        <InputField
          label="Confirm Password"
          placeholder="Repeat your password"
          type="password"
          register={register("confirmPassword")}
          isConfirmPassword={true}
          error={errors.confirmPassword?.message}
          inputClassName="py-2.5 text-sm lg:py-[14px] lg:text-body-large"
          autoComplete="new-password"
        />
      </div>

      <PasswordCheck
        control={control}
        className="gap-1.5 p-3 lg:gap-[8px] lg:p-[16px]"
      />

      <Button
        isValid={isValid}
        type="submit"
        loading={isSubmitting}
        className="h-10 w-full bg-linear-to-r from-[#003D9B] to-[#0052CC] text-white lg:h-[48px]"
      >
        Create Account
      </Button>
    </form>
  );
}
