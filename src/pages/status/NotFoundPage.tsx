import { Link } from "@tanstack/react-router";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { HomeIcon } from "@/components/icons/HomeIcon";
import { StateScreen } from "@/components/layout/StateScreen";
import { Button } from "@/components/ui/button";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";

/** Route-level 404 for unknown hash paths. */
export const NotFoundPage = () => {
  usePageMetadata(PAGE_METADATA.notFound);

  return (
    <StateScreen
      titleId="not-found-title"
      code="404"
      title="ဒီစာမျက်နှာကို ရှာမတွေ့ပါ"
      description="လင့်ခ်က မှားနေနိုင်သည် သို့မဟုတ် ဒီစာမျက်နှာကို ဖယ်ရှားထားနိုင်သည်။"
      actions={
        <Button asChild size="lg" className="w-full px-6 text-[15px] sm:w-auto">
          <Link to="/">
            <HomeIcon className="h-5 w-5" />
            Home
            <ArrowIcon />
          </Link>
        </Button>
      }
    />
  );
};
