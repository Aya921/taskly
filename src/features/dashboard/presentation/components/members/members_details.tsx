import { MembersCard } from "./members_card";
import type { ProjectMemberEntity } from "../../../domain/entity/project_member_entity";

type MembersDetailsProps = {
  members: ProjectMemberEntity[];
};

export function MembersDetails({ members }: Readonly<MembersDetailsProps>) {
  if (members.length === 0) {
    return (
      <p className="py-10 text-center text-body-large text-palette-001">
        No members found for this project.
      </p>
    );
  }

  return (
    <div className="mx-auto flex w-full flex-col md:max-w-[585px] md:rounded-lg md:bg-palette-003 md:p-1">
      <div className="hidden items-center bg-palette-060 py-5 text-caption text-palette-001 uppercase md:flex">
        <p className="w-full max-w-[389px] px-8">Members</p>
        <p className="flex-1 px-8">Role</p>
      </div>

      <div className="flex flex-col gap-3 md:gap-0 ">
        {members.map((member) => (
          <MembersCard
            key={member.id}
            name={member.name}
            email={member.email}
            role={member.role}
          />
        ))}
      </div>
    </div>
  );
}
