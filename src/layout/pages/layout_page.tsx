import { useState } from "react";
import { Outlet } from "react-router";
import { ProjectsProvider } from "../../features/dashboard/presentation/context/projects_provider";
import { useResponsive } from "../../hooks/use_responsive";
import { LayoutHeader } from "../components/layout_header";
import { MobileNavbar } from "../components/mobile_navbar";
import { Sidebar } from "../components/sidebar";

export function LayoutPage() {
  const { isMobile } = useResponsive();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <ProjectsProvider>
      <div
        className={`flex h-[100vh] w-full ${isMobile ? "flex-col justify-between" : "flex-row"}`}
      >
        {!isMobile && <Sidebar isMobile={isMobile} />}
        {isMobile && isMenuOpen && (
          <div className="fixed inset-0 z-50 flex">
            <Sidebar onClose={() => setIsMenuOpen(false)} isMobile={isMobile} />
            <button
              className="flex-1 bg-black/40"
              onClick={() => setIsMenuOpen(false)}
            />
          </div>
        )}

        <div className="flex flex-grow flex-col">
          <LayoutHeader onMenuClick={() => setIsMenuOpen((prev) => !prev)} />
          <main
            className={`flex-1 overflow-y-auto bg-white flex flex-col h-full ${
              isMobile ? "p-6" : "px-[32px] py-[24px]"
            }`}
          >
            <Outlet />
          </main>
        </div>

        {isMobile && <MobileNavbar />}
      </div>
    </ProjectsProvider>
  );
}
