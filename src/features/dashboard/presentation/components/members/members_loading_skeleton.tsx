const bar = "shimmer rounded-sm bg-palette-017";
function MemberCardSkeleton() {
  return (
    <div className="mb-[1px] flex items-center justify-between rounded-lg border border-palette-003 bg-background-default p-[15px] md:justify-start md:rounded-none md:border-0 md:px-8 md:py-5">
      <div className="flex items-center gap-4 md:w-full md:max-w-[389px]">
        <div className="size-12 shrink-0 animate-pulse rounded-[12px] bg-palette-017 md:rounded-[8px]" />
        <div className="flex flex-col gap-1">
          <div className={`h-5 w-24 md:w-32 ${bar}`} />
          <div className={`h-4 w-32 md:w-44 ${bar}`} />
        </div>
      </div>
      <div className="h-[19px] w-[57px] shrink-0 animate-pulse rounded-[12px] bg-palette-017 md:h-[23px] md:w-[65px]" />
    </div>
  );
}

export function MembersLoadingSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading members"
      className="flex flex-col gap-3 max-md:-mx-2 max-md:pt-2 md:gap-11 "
    >
      <div className="flex items-end justify-between gap-4">
        <div className="flex w-full flex-col gap-1 md:w-auto md:gap-4">
          <div className={`hidden h-4 w-40 md:block ${bar}`} />
          <div
            className={`mx-auto h-10 w-[220px] md:mx-0 md:w-[360px] ${bar}`}
          />
        </div>
        <div className="hidden h-12 w-[170px] animate-pulse rounded-[2px] bg-palette-017 md:block" />
      </div>

      <div className="mx-auto flex w-full flex-col md:max-w-[585px] md:rounded-lg md:bg-background-default md:p-1">
        <div className="hidden items-center border-b border-palette-003 py-5 md:flex">
          <div className="w-full max-w-[389px] px-8">
            <div className={`h-4 w-16 ${bar}`} />
          </div>
          <div className="flex-1 px-8">
            <div className={`h-4 w-10 ${bar}`} />
          </div>
        </div>

        <div className="flex flex-col gap-3 opacity-60 md:gap-0">
          {Array.from({ length: 6 }, (_, index) => (
            <MemberCardSkeleton key={index} />
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-5 md:hidden">
        <div className="size-10 animate-pulse rounded-[10px] bg-palette-017" />
      </div>
    </div>
  );
}
