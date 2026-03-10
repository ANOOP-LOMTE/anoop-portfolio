"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function ForceHomeRefresh() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Only triggers on initial mount (which happens on a hard refresh or direct URL entry)
    if (pathname !== "/") {
      router.replace("/");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
