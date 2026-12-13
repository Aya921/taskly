import Tip from "../../../../../assets/images/tip.svg?react";

export function ProjectProTip() {
  return (
    <>
      <div className="pt-12 md:hidden">
        <div className="flex flex-col gap-2 rounded-lg bg-palette-003 p-6">
          <p className="text-label-medium text-palette-012">Pro Tip</p>
          <p className="text-body-small-2 text-palette-012">
            You can invite project members and assign epics immediately after
            the initial creation process.
          </p>
        </div>
      </div>

      <div className="hidden items-center justify-center gap-3 bg-palette-003 py-6 md:flex">
        <Tip className="h-[15px] w-[12px]" />
        <p className="text-label-medium-2 text-palette-012">
          Pro Tip:{" "}
          <span className="text-body-small-2">
            You can invite project members and assign epics immediately after
            the initial creation process.
          </span>
        </p>
      </div>
    </>
  );
}
