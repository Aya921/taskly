import { RoutesName } from "../../../../routes/routes_name";
import { MembersCard } from "../components/members/members_card";
import { HeaderWithBtn } from "../components/shared/header_with_btn";
import { useNavigate } from "react-router";
import AddPersonIcon from "../../../../assets/images/addPerson.svg?react";

export function MembersPage() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-3 max-md:-mx-2 max-md:pt-2 max-md:[&>div:first-child>div]:w-full max-md:[&>div:first-child_p]:py-0.5 max-md:[&>div:first-child_p]:text-center max-md:[&_nav]:hidden md:gap-11">
      <HeaderWithBtn buttonClassName="text-label-medium" title="Project Members"  buttonDetails={
        <div className="flex items-center justify-center gap-2">
              <AddPersonIcon className="h-3 w-4" />
          <p>Invite Member</p>
        
        </div>
      } buttonOnClick={() => navigate(RoutesName.members)} />

      <div className="mx-auto flex w-full flex-col md:max-w-[585px] md:rounded-lg md:bg-palette-003 md:p-1">
        <div className="hidden items-center bg-palette-060 py-5 text-caption text-palette-001 uppercase md:flex">
          <p className="w-full max-w-[389px] px-8">Members</p>
          <p className="flex-1 px-8">Role</p>
        </div>

        <div className="flex flex-col gap-3 md:gap-0 ">
         <MembersCard name="John Doe" email="john.doe@example.com" role="owner" />
         <MembersCard name="John Doe" email="john.doe@example.com" role="owner" />
         <MembersCard name="John Doe" email="john.doe@example.com" role="owner" />
         <MembersCard name="John Doe" email="john.doe@example.com" role="owner" />
        </div>
      </div>

      <div className="flex justify-end pt-5 md:hidden">
        <button
          type="button"
          aria-label="Invite Member"
          onClick={() => navigate(RoutesName.members)}
          className="flex size-10 cursor-pointer items-center justify-center rounded-[10px] bg-linear-to-br from-[#003D9B] to-[#0052CC] shadow-[0px_10px_15px_-3px_rgba(0,61,155,0.2),0px_4px_6px_-4px_rgba(0,61,155,0.2)]"
        >
          <AddPersonIcon className="h-[13.333px] w-[18.333px]" />
        </button>
      </div>
    </div>
  );
}
