import { WifiOff } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useOffline } from "@/lib/useOffline";

/**
 * Home connectivity notice (T6.3). Hidden while online; appears when the
 * device goes offline so users know before starting a scan that analysis
 * needs a connection. Icon + text (C-2) on the neutral Alert surface —
 * offline is informational, not a danger state.
 */
export const OfflineBanner = () => {
  const offline = useOffline();

  if (!offline) return null;

  return (
    <Alert
      className="mt-4"
      icon={<WifiOff className="h-4 w-4" />}
      data-slot="offline-banner"
    >
      <AlertTitle>ချိတ်ဆက်မှုမရှိပါ</AlertTitle>
      <AlertDescription>
        အင်တာနက်ချိတ်ဆက်မှုဖြင့်သာ စစ်ဆေးမှု လုပ်ဆောင်နိုင်ပါမည်။ ချိတ်ဆက်ပြီး
        ထပ်စမ်းပါ။
      </AlertDescription>
    </Alert>
  );
};
