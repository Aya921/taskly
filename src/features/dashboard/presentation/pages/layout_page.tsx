import LogoIcon from "../../../../assets/images/logoIcon.svg?react";
import FileIcon from "../../../../assets/images/file.svg?react";
import ArrowLeftIcon from "../../../../assets/images/arrowLeft.svg?react";
import LogoutIcon from "../../../../assets/images/logout.svg?react";
import { useState } from "react";
import { useAuth } from "../../../../hooks/use_auth";
import { getInitialLetter } from "../../../../utils/get_initial_letter";




export function LayoutPage() {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const { logout ,userData} = useAuth();
  return (
    <div className="flex h-[100dvh]">
      <aside className="flex flex-col justify-between p-[16px] bg-palette-003">
        <div className="h-[68px]">

          <button className={`rounded[4px] flex h-[40px] items-center gap-[12px]  p-2 ${isCollapsed ? "" : "w-[244px]"}`}>
            <LogoIcon className="h-[20px] w-[18px]" />
            <p
              className={`text-heading-h3 text-primary-default uppercase ${isCollapsed ? "hidden" : ""}`}
            >
              taskly
            </p>
          </button>
        </div>

        <div className="flex flex-grow flex-col justify-between gap-[14px] overflow-y-auto ">
          <div>
            <a
              href="#"
              className={`bg-background-default rounded-[4px] flex h-[40px]  items-center gap-[12px]  p-2 ${isCollapsed ? "" : "w-[244px]"} shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]`}
            >
              <FileIcon className="h-[16px] w-[20px]" />
              <p
                className={`text-body-medium text-primary-default ${isCollapsed ? "hidden" : ""}`}
              >
                Projects
              </p>
            </a>

          </div>

          <div >
            <button
              onClick={() => setIsCollapsed((prev) => !prev)}
              className="rounded[4px] flex items-center gap-[12px]  p-[10px]"
            >
              <ArrowLeftIcon className={`h-[20px] w-[12px] ${isCollapsed ? "rotate-180" : ""}`} />
              <p
                className={`text-body-medium text-primary-default ${isCollapsed ? "hidden" : ""}`}
              >
                Collapse
              </p>
            </button>

            <button
              onClick={logout}
              className="rounded[4px] flex items-center gap-[12px] p-[10px]"
            >
              <LogoutIcon className="h-[18px] w-[18px]" />
              <p
                className={`text-body-medium text-status-error ${isCollapsed ? "hidden" : ""}`}
              >
                Logout
              </p>
            </button>
          </div>
        </div>
      </aside>

      <div className="flex flex-grow flex-col">

        <header className="px-[24px] py-[12px] bg-background-default border-b  border-palette-010">

          <div className="flex items-center justify-end gap-4">

            <div className="flex flex-col text-label-medium text-primary-default ">
              <p >{userData?.name}</p>
              <p>{userData?.jobTitle}</p>
            </div>

            <div className="w-[40px] h-[40px] rounded-[8px] bg-palette-003 flex items-center justify-center bg-primary-default text-label-large text-background-default">
              {getInitialLetter(userData?.name || "")}
            </div>
          </div>



        </header>

        <main className="flex-grow overflow-y-auto ">
          
        </main>
      </div>
    </div>
  );
}
