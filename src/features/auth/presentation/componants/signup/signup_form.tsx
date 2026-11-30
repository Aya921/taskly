import { InputField } from "../../../../../shared/components/input_field";
import { PasswordCheck } from "../shared/password_check/password_check";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, type TSignupSchema } from "../../types/password_schema";
import clsx from "clsx";
import { registerUseCase } from "../../../../../di/auth_di";

export function SignupForm() {
  const { register, handleSubmit,control,formState:{errors,isValid} } = useForm<TSignupSchema>({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    defaultValues:{
      name:"",
      email:"",
      password:"",
      confirmPassword:"",
      jobTitle:"",
    }
  });

  



  const submitForm: SubmitHandler<TSignupSchema> = async(data) => {
    // TODO: Implement signup logic
    console.log(data);
    try {
      const response = await registerUseCase.execute(data);
      if (response.success) {
        console.log("Signup successful");
      } else {
        console.log("error",response.error);
        
      }
    } catch (error) {

      console.log("catch error here",error);
  };
    
  };
  return (
    <form
      className="flex w-full flex-col gap-[24px]"
      onSubmit={handleSubmit(submitForm)}
    >
      <InputField
        label="Name"
        placeholder="Enter your name"
        hint="3-50 characters, letters only."
        register={register("name")}
        error={errors.name?.message}
        
      />
      <InputField
        label="Email"
        placeholder="yourname@company.com"
        register={register("email")}
        error={errors.email?.message}
      />
      <InputField
        label="JOB TITLE (OPTIONAL)"
        placeholder="e.g. Project Manager"
        register={register("jobTitle")}
        error={errors.jobTitle?.message}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputField
          label="Password"
          placeholder="Password"
          type="password"
          register={register("password")}
          error={errors.password?.message}
        />
        <InputField
          label="Confirm Password"
          placeholder="Repeat your password"
          type="password"
          register={register("confirmPassword")}
          isConfirmPassword={true}
          error={errors.confirmPassword?.message}
        />
      </div>

      <PasswordCheck control={control} />

      <button
        type="submit"
        disabled={!isValid}
        className={clsx(
          `cursor-pointer w-full rounded-[8px] bg-linear-to-r from-[#003D9B] to-[#0052CC] 
          py-[12px] text-label-large text-background-default ${!isValid ? "opacity-50 cursor-not-allowed" : ""}`
         
        )}
      >
        Create Account
      </button>
    </form>
  );
}
