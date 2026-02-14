"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { setHasNavigatedAwayFromHome } from "@/lib/intro-state";

export function NavigationTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") {
      setHasNavigatedAwayFromHome();
    }
  }, [pathname]);

  return null;
}
