import { Link } from "@tanstack/react-router";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { ScanIcon } from "@/components/icons/ScanIcon";
import { StateScreen } from "@/components/layout/StateScreen";
import { Button } from "@/components/ui/button";

/** Empty Review state on the Pantry Paper canvas, matching the Home tone. */
export const EmptyReview = () => {
  return (
    <StateScreen
      titleId="empty-review-title"
      icon={<ScanIcon className="h-6 w-6" />}
      title="ပြန်စစ်ရန် ပုံမရှိသေးပါ"
      description="အစားအစာ label ပုံကို အရင်ရွေးပြီး ဖတ်ထားတဲ့စာသားကို ပြန်စစ်နိုင်ပါတယ်။"
      actions={
        <Button asChild size="lg" className="px-6 text-[15px]">
          <Link to="/scan">
            <ImageIcon className="h-5 w-5" />
            ပုံရွေးပြီး စစ်မယ်
            <ArrowIcon />
          </Link>
        </Button>
      }
    />
  );
};
