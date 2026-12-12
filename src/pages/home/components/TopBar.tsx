import { Link } from "@tanstack/react-router";

/**
 * Home header on the Pantry Paper canvas. The full SafeBite lockup is used as
 * one asset so the mark and wordmark keep their designed proportions. Settings
 * lives in the bottom navigation, so this header keeps a single brand action
 * instead of duplicating that control.
 */
export const TopBar = () => {
  return (
    <header className="flex items-center">
      <Link
        to="/"
        aria-label="SafeBite ပင်မစာမျက်နှာ"
        className="-ml-2 flex min-h-11 items-center rounded-input px-2 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <img
          src="/logo.svg"
          alt=""
          width={1102}
          height={304}
          className="h-10 w-auto sm:h-11"
        />
      </Link>
    </header>
  );
};
