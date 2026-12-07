import { Button } from "../../../../../shared/components/button";

type AddProjectActionsProps = {
  isValid: boolean;
  isSubmitting: boolean;
}


export function AddProjectActions({ isValid, isSubmitting }: AddProjectActionsProps) {
  
  return (
    <div className="flex justify-between pt-4 text-label-medium">
      <Button 
      
      isValid={true} type="button" className="px-6 py-3 text-palette-012">
        Back
      </Button>
      <div className="flex-1"></div>
      <Button
        isValid={isValid}
        loading={isSubmitting}
        type="submit"
        className="bg-linear-to-r from-[#003D9B] to-[#0052CC] px-8 py-3"
        
      >
        Create Project
      </Button>
    </div>
  );
}
