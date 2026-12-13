import type { SectionId } from "../../../data/preferencesOptions";

interface PreferenceStickerIconProps {
  id: SectionId;
  className?: string;
}

/**
 * Feature-local pantry-sticker icons for the four fixed preference groups.
 *
 * These are decorative illustrations only: the visible section title always
 * carries the meaning. They intentionally avoid medical crosses, safety
 * verdicts, or generated food-label imagery.
 */
export const PreferenceStickerIcon = ({
  id,
  className = "h-6 w-6",
}: PreferenceStickerIconProps) => {
  switch (id) {
    case "allergies":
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
          <path d="M12 3.6c2.4 0 4.1 1.9 4.1 4.3 0 1.5-.7 2.8-1.8 3.6 1.8.5 3 2.2 3 4.2 0 2.8-2.1 4.7-5.3 4.7s-5.3-1.9-5.3-4.7c0-2 1.2-3.7 3-4.2-1.1-.8-1.8-2.1-1.8-3.6 0-2.4 1.7-4.3 4.1-4.3Z" />
          <path d="M9.4 6.4c.8.4 1.3 1.2 1.3 2.1M9.4 15.8c.8-.4 1.3-1.2 1.3-2.1" />
        </svg>
      );

    case "restrictions":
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
          <path d="M7 3.5v6.2M10 3.5v6.2M8.5 9.7v10.8M8.5 9.7c-1.8 0-3-1.2-3-3V3.5M8.5 9.7c1.8 0 3-1.2 3-3V3.5" />
          <path d="M17.5 20.5v-7.2c0-2.7 1.5-5 3.6-6.4.9 2.7 0 5.5-2 7.2" />
          <path d="M18.3 9c.7 1.2 1 2.5.9 3.9" />
        </svg>
      );

    case "otherPreferences":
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
          <path d="M11 3.8c.6 3.9 2.3 5.6 6.2 6.2-3.9.6-5.6 2.3-6.2 6.2-.6-3.9-2.3-5.6-6.2-6.2 3.9-.6 5.6-2.3 6.2-6.2Z" />
          <path d="M18 16.2c.2 1.7.9 2.4 2.6 2.6-1.7.2-2.4.9-2.6 2.6-.2-1.7-.9-2.4-2.6-2.6 1.7-.2 2.4-.9 2.6-2.6Z" />
        </svg>
      );

    case "healthConditions":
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
          <path d="M12 20.2c-4.8-3.1-7.5-5.8-7.5-9.4 0-2.3 1.8-4.1 4.1-4.1 1.4 0 2.7.9 3.4 2.1.7-1.2 2-2.1 3.4-2.1 2.3 0 4.1 1.8 4.1 4.1 0 3.6-2.7 6.3-7.5 9.4Z" />
          <path d="M8.4 10.3c.4-1.1 1.3-1.8 2.4-1.9" />
        </svg>
      );
  }
};
