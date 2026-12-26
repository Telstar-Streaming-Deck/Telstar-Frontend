import { useCallback, useRef } from "react";

export function useDebounce(delay = 500) {
  const lastClick = useRef(0);
  return useCallback(() => {
    const now = Date.now();
    const isAllowed = now - lastClick.current >= delay;
    lastClick.current = now;
    return isAllowed;
  }, [delay]);
}
