import { useState } from "react";
import { forgetPasswordUseCase } from "../../../../di/auth_di";
import { toast } from "sonner";
import { useCountdown } from "./use_countdown";


const RESEND_SECONDS = 1 * 60; 


export function useResendEmail() {


  const { secondsLeft, start } = useCountdown();


    const[submittedEmail, setSubmittedEmail] = useState<string | null>(null);

    const handleResend = async (submittedEmail:string) => {
        if (!submittedEmail) return;
    
        try {
          const response = await forgetPasswordUseCase.execute({
            email: submittedEmail,
          });
    
          if (!response.success) {
            toast.error(
              response.error ??
                "Something went wrong while resending the reset link. Please try again later.",
            );
            return;
          }

         
          setSubmittedEmail(submittedEmail);
          start(RESEND_SECONDS);
        } catch {
          toast.error("We couldn't resend the reset link. Please try again.");
        }
      };

      return { handleResend,submittedEmail,secondsLeft };
}