import { useNavigate } from "react-router";
import { HeaderWithBtn } from "../shared/header_with_btn";
import { RoutesName } from "../../../../../routes/routes_name";
import { MembersDetails } from "./members_details";
import AddPersonIcon from "../../../../../assets/images/addPerson.svg?react";
import type { ProjectMemberEntity } from "../../../domain/entity/project_member_entity";

type MembersProps = {
    members: ProjectMemberEntity[];
}
export function Members({ members }: Readonly<MembersProps>) {
    const navigate = useNavigate();
    return(
        <div className="flex flex-col gap-3 max-md:-mx-2 max-md:pt-2 max-md:[&>div:first-child>div]:w-full max-md:[&>div:first-child_p]:py-0.5 max-md:[&>div:first-child_p]:text-center max-md:[&_nav]:hidden md:gap-11">
        <HeaderWithBtn buttonClassName="text-label-medium" title="Project Members"  buttonDetails={
          <div className="flex items-center justify-center gap-2">
                <AddPersonIcon className="h-3 w-4" />
            <p>Invite Member</p>
          
          </div>
        } buttonOnClick={() => navigate(RoutesName.members)} />
  
       <MembersDetails members={members} />
  
        <div className="flex justify-end pt-5 md:hidden">
          <button
            type="button"
            aria-label="Invite Member"
            onClick={() => navigate(RoutesName.members)}
            className="flex size-10 cursor-pointer items-center justify-center rounded-[10px] bg-linear-to-br from-[#003D9B] to-[#0052CC] shadow-[0px_10px_15px_-3px_rgba(0,61,155,0.2),0px_4px_6px_-4px_rgba(0,61,155,0.2)]"
          >
            <AddPersonIcon className="h-3 w-5" />
          </button>
        </div>
      </div>
    )
}