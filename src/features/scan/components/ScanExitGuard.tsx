import { useBlocker } from '@tanstack/react-router'
import { useScan } from '../scanContext'
import { hasUnfinishedScan } from '../scanState'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const SCAN_PATHS = new Set(['/scan', '/review', '/results'])

/**
 * Blocks leaving an unfinished scan and asks the user to decide.
 * The shared Dialog supplies the modal accessibility the hand-rolled overlay
 * lacked: focus trap, initial focus inside the panel, `aria-modal` plus
 * labelled/described wiring, and an inert background. Escape means "stay"
 * (`blocker.reset`), matching the cancel button, and the overlay does not
 * dismiss on tap so the decision is always explicit.
 */
export function ScanExitGuard() {
  const { state, resetScan } = useScan()
  const blocker = useBlocker({
    shouldBlockFn: ({ next }) =>
      hasUnfinishedScan(state) && !SCAN_PATHS.has(next.fullPath),
    withResolver: true,
    enableBeforeUnload: hasUnfinishedScan(state),
  })

  if (blocker.status !== 'blocked') return null

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) blocker.reset()
      }}
    >
      <DialogContent
        aria-modal="true"
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>စစ်ဆေးမှုကို ထွက်မလား။</DialogTitle>
          <DialogDescription>
            မပြီးသေးသော ပုံနှင့် ပြင်ဆင်ချက်များ ပျောက်ဆုံးပါမည်။
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={blocker.reset}
            className="rounded-input flex-1 hover:bg-surface"
          >
            ဆက်နေမည်
          </Button>
          <Button
            type="button"
            onClick={() => {
              resetScan()
              blocker.proceed?.()
            }}
            className="rounded-input flex-1 shadow-none hover:translate-y-0"
          >
            ထွက်မည်
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
