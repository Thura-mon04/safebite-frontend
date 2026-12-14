import { LoaderCircle } from "lucide-react";
import { StateScreen } from "@/components/layout/StateScreen";
import { Skeleton } from "@/components/ui/skeleton";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";

/**
 * Route-level pending state while a lazy route chunk is fetched. It uses an
 * indeterminate indicator plus decorative skeleton rows, never a fake
 * percentage or invented analysis content.
 */
export const RouteLoadingPage = () => {
  usePageMetadata(PAGE_METADATA.routeLoading);

  return (
    <StateScreen
      titleId="route-loading-title"
      role="status"
      ariaLive="polite"
      busy
      icon={
        <LoaderCircle className="h-6 w-6 animate-spin motion-reduce:animate-none" />
      }
      title="စာမျက်နှာ ဖွင့်နေပါသည်"
      description="ခဏစောင့်ပါ။ SafeBite က လိုအပ်တဲ့ အချက်အလက်တွေကို ပြင်ဆင်နေပါတယ်။"
    >
      <div aria-hidden="true" className="mx-auto mt-8 w-full max-w-sm space-y-2">
        <Skeleton className="h-3.5 w-2/5 rounded-pill" />
        <Skeleton className="h-12 w-full rounded-card" />
        <Skeleton className="h-12 w-full rounded-card" />
        <Skeleton className="h-12 w-4/5 rounded-card" />
      </div>
    </StateScreen>
  );
};
