import { Avatar } from "../../../../../shared/components/states/avatar";

type MembersCardProps = {
    name: string;
    email: string;
    role: string;
}
export function MembersCard({ name, email, role }: Readonly<MembersCardProps>) {
    return(
        <div className=" flex  items-center justify-between rounded-lg border border-palette-003 p-[15px] md:justify-start md:rounded-none md:border-0 bg-background-default mb-[1px] md:px-8 md:py-5">
        {/* //avatar and text */}
        <div className="flex items-center gap-4 md:w-full md:max-w-[389px]">
          <Avatar
            name={name}
            className="h-[48px] w-[48px] shrink-0 bg-palette-014 text-label-large text-primary-default max-md:rounded-[12px] md:bg-palette-018 md:text-label-medium"
          />
          <div className="flex min-w-0 flex-col text-label-medium text-primary-default">
            <p className="truncate text-label-medium text-primary-default">
              {name}
            </p>
            <p className="truncate text-caption-2 text-palette-001 md:text-body-small-2">
              {email}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-center rounded-[12px] bg-palette-002 px-2 py-0.5 text-micro text-palette-001 uppercase md:bg-primary-default md:px-3 md:py-1 md:text-background-default">
          {role}
        </div>
      </div>
    )
}
