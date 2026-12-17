import { Button } from "../../../../../shared/components/button";
import { FormPageHeader } from "../projects/project_page_header";

type HeaderWithBtnProps = {
  title: string;
  subtitle?: string;
  buttonDetails: React.ReactNode;
  buttonOnClick: () => void;
  buttonClassName?: string;
}
export function HeaderWithBtn({ title, subtitle, buttonDetails, buttonOnClick, buttonClassName  }: Readonly<HeaderWithBtnProps>) {
  

  return (
    <div className="flex items-end justify-between gap-4">
      <FormPageHeader
        title={title}
        subtitle={subtitle}
      />
      <Button
        isValid={true}
        type="button"
        onClick={buttonOnClick}
        className={`hidden rounded-[2px] bg-linear-to-r from-[#003D9B] to-[#0052CC] px-6 py-3  md:inline-flex ${buttonClassName}`}
      >
        {buttonDetails}
      </Button>
    </div>
  );
}
