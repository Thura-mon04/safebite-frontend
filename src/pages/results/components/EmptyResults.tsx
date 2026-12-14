import { Link } from "@tanstack/react-router";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { FoodIcon } from "@/components/icons/FoodIcon";
import { StateScreen } from "@/components/layout/StateScreen";
import { Button } from "@/components/ui/button";

/** Empty Results state on the Pantry Paper canvas, matching the Home tone. */
export const EmptyResults = () => {
  return (
    <StateScreen
      titleId="empty-results-title"
      icon={<FoodIcon className="h-7 w-7" />}
      title="ရလဒ်မရှိသေးပါ"
      description="အစားအစာ label ပုံတစ်ပုံရွေးပြီး ပါဝင်ပစ္စည်းတွေကို စစ်ဆေးကြည့်ပါ။"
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
