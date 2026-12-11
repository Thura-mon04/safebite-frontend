import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SettingsIcon } from "@/components/icons/SettingsIcon";

export const TopBar = () => {
  return (
    <header className="flex items-center justify-between gap-3">
      <img
        src="/logo.svg"
        alt="SafeBite"
        width={144}
        height={40}
        className="h-9 w-auto sm:h-10"
      />
      <Button
        asChild
        variant="secondary"
        className="gap-2 rounded-pill px-3.5 text-[14px] font-semibold hover:border-primary/40 hover:bg-soft-green/80"
      >
        <Link to="/preferences" aria-label="အစားအစာ လိုအပ်ချက်များ ပြင်ရန်">
          <SettingsIcon className="h-4.5 w-4.5" />
          လိုအပ်ချက်
        </Link>
      </Button>
    </header>
  );
};
