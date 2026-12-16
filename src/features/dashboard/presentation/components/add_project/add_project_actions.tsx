import { useNavigate } from "react-router";
import { Button } from "../../../../../shared/components/button";

type AddProjectActionsProps = {
  isValid: boolean;
  isSubmitting: boolean;
  submitButtonText: string;
};

export function AddProjectActions({
  isValid,
  isSubmitting,
  submitButtonText,
}: Readonly<AddProjectActionsProps>) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-4 pt-4 md:flex-row md:items-center md:gap-0 justify-between ">
      <Button
        isValid={true}
        onClick={() => {
          void navigate(-1);
        }}
        type="button"
        className="order-2 w-full px-6 py-3 text-label-large text-primary-default md:order-1 md:w-auto md:text-label-medium md:text-palette-012"
      >
        Back
      </Button>
    
      <Button
        isValid={isValid}
        loading={isSubmitting}
        type="submit"
        className="order-1 w-full bg-linear-to-r from-[#003D9B] to-[#0052CC] px-6 py-4 text-label-large shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] md:order-2 md:w-auto md:px-8 md:py-3 md:shadow-none"
      >
        {submitButtonText}
      </Button>
    </div>
  );
}
