import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { SlidersIcon } from '@/components/icons/SlidersIcon'

export const TopBar = () => {
  return (
    <header className="flex items-center justify-between px-1">
      <img
        src="/logo.svg"
        alt="SafeBite"
        width={152}
        height={42}
        className="h-[42px] w-auto"
      />
      <Button
        asChild
        variant="outline"
        size="icon"
        className="border-border bg-surface text-text"
      >
        <Link to="/preferences" aria-label="သင့်အစားအစာ profile">
          <SlidersIcon />
        </Link>
      </Button>
    </header>
  );
}
