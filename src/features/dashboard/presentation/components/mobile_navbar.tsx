import { MobileNavbarItem } from "./mobile_navbar_item";
import DetailsIcon from "../../../../assets/images/details.svg?react";
import MemberIcon from "../../../../assets/images/member.svg?react";
import ProjectIcon from "../../../../assets/images/projects.svg?react";
import TaskIcon from "../../../../assets/images/task.svg?react";
import EpicsIcon from "../../../../assets/images/epics.svg?react";

export function MobileNavbar() {
  return (
    <div className="flex items-center justify-between border-t border-palette-003 bg-palette-003 px-[28px] py-[16px]">
      <MobileNavbarItem Icon={EpicsIcon} label="Epics" />
      <MobileNavbarItem Icon={TaskIcon} label="Tasks" />
      <MobileNavbarItem Icon={ProjectIcon} label="Projects" />
      <MobileNavbarItem Icon={MemberIcon} label="Members" />
      <MobileNavbarItem Icon={DetailsIcon} label="Details" />
    </div>
  );
}
