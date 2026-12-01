import { InputField } from "../../../../../shared/components/input_field";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../../../../shared/components/button";
import { useState } from "react";
import { toast } from "sonner";
import { loginSchema, type TLoginSchema } from "../../types/login_schema";
import { loginUseCase } from "../../../../../di/auth_di";
import { useAuth } from "../../../../../hooks/use_auth";
export function LoginForm() {
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const {handleSetLoginResponse}=useAuth()
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<TLoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const submitForm: SubmitHandler<TLoginSchema> = async (data) => {
    console.log(data);
    setIsLoading(true);
    setError("");

    const response = await loginUseCase.execute(data);
    setIsLoading(false);
    if (response.success) {
     handleSetLoginResponse(response.data??null,rememberMe)
    } else {
      toast.error(
        response.error ??
          "Something went wrong when login  Please Try Again Later",
      );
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
      />
      <InputField
        label="Password"
        placeholder="Password"
        type="password"
        register={register("password")}
        error={errors.password?.message}
      />

      <div className="flex items-center justify-between">
        {/* checkbox */}
        <div className="flex items-center gap-[8px]">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={() => setRememberMe(!rememberMe)}
            className="h-[16px] w-[16px]"
          />

          <label htmlFor="rememberMe">Remember me</label>
        </div>
        {/* forget password */}
        <button
          type="button"
          className="cursor-pointer text-body-medium-3 text-primary-default"
        >
          Forgot Password?
        </button>
      </div>

      <Button
        isValid={isValid}
        onClick={handleSubmit(submitForm)}
        type="submit"
        loading={isLoading}
        error={error}
      >
        Login
      </Button>
    </form>
  );
}
