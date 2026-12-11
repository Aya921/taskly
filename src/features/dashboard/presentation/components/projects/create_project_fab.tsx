import { useNavigate } from "react-router";
import PlusIcon from "../../../../../assets/images/plus.svg?react";
import { Button } from "../../../../../shared/components/button";
import { RoutesName } from "../../../../../routes/routes_name";

export function CreateProjectFab() {
  const navigate = useNavigate();

  return (
    <Button
      isValid={true}
      type="button"
      aria-label="Create New Project"
      onClick={() => navigate(RoutesName.addProject)}
      className="fixed right-6 bottom-[100px] z-30 flex h-14 w-14 rounded-[12px] bg-linear-to-r from-[#003D9B] to-[#0052CC] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] md:hidden"
    >
      <PlusIcon className="h-[14px] w-[14px]" />
    </Button>
  );
}
