import { useEffect, useState } from "react";
import { FeedbackForm } from "@/features/preferences/components/FeedbackForm";
import { readFirstScanFeedback, saveFirstScanFeedback } from "@/lib/storage";

export const FirstScanFeedbackPrompt = () => {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (readFirstScanFeedback() !== "ready") return;
    let timer: number | undefined;
    const cancelTimer = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const schedule = () => {
      cancelTimer();
      if (document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        if (document.querySelector('[role="dialog"]')) {
          schedule();
          return;
        }
        document.removeEventListener("visibilitychange", schedule);
        saveFirstScanFeedback("shown");
        setShown(true);
      }, 2000);
    };
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancelTimer();
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return shown ? <FeedbackForm automatic /> : null;
};
