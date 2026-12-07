import Tip from "../../../../../assets/images/tip.svg?react";

export function ProjectProTip() {
  return (
    <div className="flex items-center justify-center gap-3 py-6 bg-palette-003 ">
      <Tip className="h-[15px] w-[12px]" />
      <p className="text-label-medium-2 text-palette-012">
        Pro Tip:{" "}
        <span className="text-body-small-2">
          You can invite project members and assign epics immediately after the
          initial creation process.
        </span>
      </p>
    </div>
  );
}
