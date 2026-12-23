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
          <path d="M8 9A4 4 0 0 1 16 9c0 1.6-1.2 2.9-2 3.7.9.7 2.4 2 2.4 3.6A4.4 4.4 0 0 1 12 20.74.4 4.4 0 0 1 7.6 16.3c0-1.6 1.5-2.9 2.4-3.6C9.2 11.9 8 10.6 8 9Z" />
          <path d="M9.8 7.4 11.2 6M13.2 9.6l1.4-1.4M9.6 15.4l1.5-1.4M13.2 17.6l1.4-1.4" />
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
          <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
          <path d="M7.5 7.5h.01" />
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
