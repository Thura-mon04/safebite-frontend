import { useEffect, useState } from "react";
import { FeedbackForm } from "@/features/preferences/components/FeedbackForm";
import { readFirstScanFeedback, saveFirstScanFeedback } from "@/lib/storage";

export const FirstScanFeedbackPrompt = () => {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (readFirstScanFeedback() !== "ready") return;
    const progressBar = document.getElementById("intake-calorie-progress");
    if (!progressBar) return;

    let visible = false;
    let timer: number | undefined;
    const cancelTimer = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const schedule = () => {
      cancelTimer();
      if (!visible || document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        if (document.querySelector('[role="dialog"]')) {
          schedule();
          return;
        }
        observer.disconnect();
        document.removeEventListener("visibilitychange", schedule);
        saveFirstScanFeedback("shown");
        setShown(true);
      }, 3000);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { threshold: 0.5 });
    observer.observe(progressBar);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancelTimer();
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return shown ? <FeedbackForm automatic /> : null;
};
