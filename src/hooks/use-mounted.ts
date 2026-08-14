"use client";

import { useEffect, useState } from "react";

/**
 * Custom hook that returns true once the component is mounted on the client.
 * Useful for avoiding hydration mismatches with theme or browser-only APIs.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
