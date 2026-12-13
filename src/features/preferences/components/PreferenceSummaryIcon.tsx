interface PreferenceSummaryIconProps {
  className?: string;
}

/**
 * Decorative tally icon for the always-visible preference summary strip.
 * The adjacent count and label carry the meaning.
 */
export const PantryBasketIcon = ({
  className = "h-5 w-5",
}: PreferenceSummaryIconProps) => {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4.5 9.5h15l-1.5 8.2a2 2 0 0 1-2 1.6H8a2 2 0 0 1-2-1.6L4.5 9.5Z" />
      <path d="M8.6 9.5 10 4.8M15.4 9.5 14 4.8" />
      <path d="m9.2 13.8 1.9 1.9 3.9-3.9" />
    </svg>
  );
};

/**
 * Custom trash can for the clear-all action. The visible `ဖျက်မည်` label and
 * the button's accessible name keep the destructive action explicit without
 * relying on icon recognition or color alone.
 */
export const DeletePreferencesIcon = ({
  className = "h-4 w-4",
}: PreferenceSummaryIconProps) => {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4.5 7.5h15" />
      <path d="M9 7.5V5.2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.3" />
      <path d="m6.8 7.5.8 11.6a1.8 1.8 0 0 0 1.8 1.7h5.2a1.8 1.8 0 0 0 1.8-1.7l.8-11.6" />
      <path d="M10 10.8v6.2M14 10.8v6.2" />
    </svg>
  );
};
