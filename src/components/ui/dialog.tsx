import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

/**
 * SafeBite Dialog — shadcn/ui structure on the Radix dialog primitive.
 *
 * Added in the design-system completion pass so the scan exit guard gets real
 * modal behavior that the previous hand-rolled overlay could not provide:
 * focus trap, focus move into the panel on open and restore on close, and
 * `aria-modal` plus `aria-labelledby` / `aria-describedby` wiring.
 *
 * Visual language matches the approved exit-guard presentation: overlay
 * `bg-text/25`; panel `rounded-panel bg-surface p-5 shadow-2xl`, bottom
 * centred on mobile and centred from the `sm` breakpoint.
 *
 * Behavior defaults:
 * - No close affordance is rendered; pass `showCloseButton` to add one.
 * - Escape is a cancel: screens handle `onEscapeKeyDown` / `onOpenChange`.
 * - Outside interaction closes the dialog only if the screen allows it; a
 *   decision dialog prevents it with `onInteractOutside={(e) => e.preventDefault()}`
 *   so a stray tap cannot dismiss it.
 *
 * The panel is a non-interactive container, so it never paints a focus ring.
 */
const Dialog = (props: React.ComponentProps<typeof DialogPrimitive.Root>) => {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
};

const DialogTrigger = (
  props: React.ComponentProps<typeof DialogPrimitive.Trigger>,
) => {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
};

const DialogPortal = (
  props: React.ComponentProps<typeof DialogPrimitive.Portal>,
) => {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
};

const DialogClose = (
  props: React.ComponentProps<typeof DialogPrimitive.Close>,
) => {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
};

const DialogOverlay = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) => {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn("fixed inset-0 z-50 bg-text/25", className)}
      {...props}
    />
  );
};

const DialogContent = ({
  className,
  children,
  showCloseButton = false,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
}) => {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-panel bg-surface p-5 shadow-2xl outline-none sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-input text-muted transition-colors hover:bg-subtle hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-5 w-5"
            >
              <path strokeLinecap="round" d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
            </svg>
            <span className="sr-only">ပိတ်မည်</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
};

const DialogHeader = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
};

const DialogFooter = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("mt-5 flex gap-3", className)}
      {...props}
    />
  );
};

const DialogTitle = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) => {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-[20px] leading-7 font-bold text-text", className)}
      {...props}
    />
  );
};

const DialogDescription = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) => {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-[14px] leading-5.5 text-muted", className)}
      {...props}
    />
  );
};

export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
