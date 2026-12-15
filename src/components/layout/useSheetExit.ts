import { useCallback, useRef, useState } from "react";

/**
 * Pairs with FlowSheet's `exitRequested`/`onExited` props: pages request a
 * dismissal together with the navigation it should trigger, and FlowSheet
 * runs that navigation only after the slide-down finishes (immediately under
 * reduced motion). Both callbacks stay referentially stable so page effects
 * can depend on them safely.
 */
export const useSheetExit = () => {
  const [exitRequested, setExitRequested] = useState(false);
  const pendingRef = useRef<(() => void) | null>(null);

  const requestExit = useCallback((after: () => void) => {
    pendingRef.current = after;
    setExitRequested(true);
  }, []);

  const handleExited = useCallback(() => {
    const after = pendingRef.current;
    pendingRef.current = null;
    after?.();
  }, []);

  return { exitRequested, requestExit, handleExited };
};
