import type { ErrorComponentProps } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { HomeIcon } from "@/components/icons/HomeIcon";
import { StateScreen } from "@/components/layout/StateScreen";
import { Button } from "@/components/ui/button";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";

/**
 * Route-level 500 for unexpected rendering or chunk errors. The raw error is
 * deliberately not shown; the reset action lets the router retry the boundary.
 */
export const ServerErrorPage = ({ reset }: ErrorComponentProps) => {
  usePageMetadata(PAGE_METADATA.serverError);

  return (
    <StateScreen
      titleId="server-error-title"
      code="500"
      tone="danger"
      role="alert"
      title="တစ်ခုခု မှားယွင်းနေပါသည်"
      description="SafeBite က ဒီစာမျက်နှာကို မပြသနိုင်သေးပါ။ ထပ်စမ်းကြည့်ပါ သို့မဟုတ် ပင်မသို့ ပြန်သွားပါ။"
      actions={
        <>
          <Button
            type="button"
            size="lg"
            className="w-full px-6 text-[15px] sm:w-auto"
            onClick={reset}
          >
            Try again
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full px-6 text-[15px] sm:w-auto"
          >
            <Link to="/">
              <HomeIcon className="h-5 w-5" />
              Home
              <ArrowIcon />
            </Link>
          </Button>
        </>
      }
    />
  );
};
