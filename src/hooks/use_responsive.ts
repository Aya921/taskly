import { useSyncExternalStore } from "react";

export const useMediaQuery = (breakpoint: string) => {
  const subscribe = (callback: () => void) => {
    const mediaQuery = window.matchMedia(breakpoint);
    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
  };

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(breakpoint).matches,
  );
};

export const useResponsive = () => {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1023px)");
  return { isMobile, isTablet, isDesktop: !isMobile && !isTablet };
};
