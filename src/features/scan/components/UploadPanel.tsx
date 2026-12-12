import { useRef, useState, type ChangeEvent } from "react";
import { useScan } from "../scanContext";
import type { ScanErrorKind } from "../scanState";
import { CameraCapture } from "./CameraCapture";
import { ScanStatus } from "./ScanStatus";
import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";
import { Button } from "@/components/ui/button";
import { CameraIcon } from "@/components/icons/CameraIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { ScanIcon } from "@/components/icons/ScanIcon";

export const UploadPanel = () => {
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const { state, selectImage } = useScan();
  const [busy, setBusy] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  const handleInput = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset the native value so choosing or capturing the same file again
    // still fires a change event.
    event.target.value = "";
    if (!file) return;

    setBusy(true);
    await selectImage(file);
    setBusy(false);
  };

  const handleCapture = async (file: File) => {
    setCameraOpen(false);
    setBusy(true);
    await selectImage(file);
    setBusy(false);
  };

  const openGallery = () => {
    setCameraOpen(false);
    // The gallery input re-mounts once the camera closes, so open it after
    // the next render rather than relying on the ref that is still null.
    window.setTimeout(() => galleryInputRef.current?.click(), 50);
  };

  const error = state.error as ScanErrorKind | null;

  return (
    <section aria-labelledby="upload-title" aria-busy={busy}>
      <SoftGreenPanel>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold leading-5 text-primary">
              အစားအစာ label
            </p>
            <h2
              id="upload-title"
              className="mt-1 text-[20px] font-bold leading-7 text-text"
            >
              Label ပုံ ရိုက်ပါ သို့မဟုတ် ရွေးပါ
            </h2>
            <p className="mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/70">
              ပါဝင်ပစ္စည်းတွေကို နားလည်ဖို့ ပုံတစ်ပုံ ရိုက်ပါ သို့မဟုတ် ရွေးပါ။
            </p>
          </div>
          <span
            aria-hidden="true"
            className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-pill border border-border bg-surface text-primary shadow-[0_4px_12px_-6px_rgba(38,51,44,0.25)]"
          >
            <ScanIcon className="h-6 w-6" />
          </span>
        </div>

        <div className="mt-5">
          {cameraOpen ? (
            <CameraCapture
              onCapture={handleCapture}
              onClose={() => setCameraOpen(false)}
              onChooseImage={openGallery}
            />
          ) : (
            <div className="flex flex-col gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() => setCameraOpen(true)}
                disabled={busy}
                className="w-full"
              >
                <CameraIcon className="h-5 w-5" />
                ကင်မရာနဲ့ ရိုက်မည်
              </Button>
              <p className="text-center text-[12px] leading-4.5 text-muted">
                ကင်မရာ အသုံးပြုခွင့် လိုအပ်ပါတယ်။
              </p>

              <label
                htmlFor="scan-image"
                className="relative flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-panel border-2 border-dashed border-primary/25 bg-surface/85 px-4 text-center transition-colors hover:border-primary hover:bg-surface focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary"
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-pill bg-soft-green text-primary"
                >
                  <ImageIcon />
                </span>
                <span className="mt-2 text-[15px] leading-5.5 font-semibold text-primary">
                  အစားအစာပုံ ရွေးရန်
                </span>
                <span className="mt-1 text-[13px] leading-5 text-muted">
                  JPG, JPEG, PNG · ပုံတစ်ပုံ
                </span>
                <input
                  ref={galleryInputRef}
                  id="scan-image"
                  type="file"
                  accept="image/jpeg,image/png,.jpg,.jpeg,.png"
                  aria-label="အစားအစာပုံ ရွေးရန်"
                  className="sr-only"
                  onChange={(event) => void handleInput(event)}
                  disabled={busy}
                />
              </label>
            </div>
          )}
        </div>

        {busy && (
          <p role="status" className="sr-only">
            ပုံကို စစ်ဆေးနေပါသည်…
          </p>
        )}
        {error && <ScanStatus error={error} />}
      </SoftGreenPanel>
    </section>
  );
};
