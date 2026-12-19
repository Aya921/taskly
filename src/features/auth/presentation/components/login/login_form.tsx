import { InputField } from "../../../../../shared/components/input_field";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../../../../shared/components/button";
import { useState } from "react";
import { toast } from "sonner";
import { loginSchema, type TLoginSchema } from "../../types/login_schema";
import { loginUseCase } from "../../../../../di/auth_di";
import { useAuth } from "../../../../../hooks/use_auth";
import { useNavigate } from "react-router";
import { RoutesName } from "../../../../../routes/routes_name";
export function LoginForm() {
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const { handleSetLoginResponse } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<TLoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const submitForm: SubmitHandler<TLoginSchema> = async (data) => {
    try {
      const response = await loginUseCase.execute(data);

      if (response.success) {
        await handleSetLoginResponse(response.data ?? null, rememberMe);
      } else {
        toast.error(
          response.error ??
            "Something went wrong while logging in. Please try again later.",
        );
      }
    } catch {
      toast.error("We couldn't complete your login. Please try again.");
    }
  };

  return (
    <form
      className="flex w-full flex-col gap-[24px]"
      onSubmit={handleSubmit(submitForm)}
    >
      <InputField
        label="Email"
        placeholder="yourname@company.com"
        register={register("email")}
        error={errors.email?.message}
        autoComplete="email"
      />
      <InputField
        label="Password"
        placeholder="Password"
        type="password"
        register={register("password")}
        error={errors.password?.message}
        autoComplete="current-password"
      />

      <div className="flex items-center justify-between">
        {/* checkbox */}
        <div className="flex items-center gap-[8px]">
          <input
            type="checkbox"
            id="rememberMe"
            checked={rememberMe}
            onChange={() => setRememberMe(!rememberMe)}
            className="h-[16px] w-[16px]"
          />

          <label htmlFor="rememberMe">Remember me</label>
        </div>
        {/* forget password */}
        <button
          onClick={() => void navigate(RoutesName.forgetPassword)}
          type="button"
          className="cursor-pointer text-body-medium-3 text-primary-default"
        >
          Forgot Password?
        </button>
      </div>

      <Button
        isValid={isValid}
        className="bg-linear-to-r from-[#003D9B] to-[#0052CC]"

        type="submit"
        loading={isSubmitting}
      >
        Login
      </Button>
    </form>
  );
}
