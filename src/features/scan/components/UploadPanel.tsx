import { useRef, useState } from "react";
import { useScan } from "../scanContext";
import type { ScanErrorKind } from "../scanState";
import { ScanStatus } from "./ScanStatus";
import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { ScanIcon } from "@/components/icons/ScanIcon";

export const UploadPanel = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const { state, selectImage } = useScan();
  const [busy, setBusy] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    await selectImage(file);
    setBusy(false);
  };

  const error = state.error as ScanErrorKind | null;

  return (
    <section aria-labelledby="upload-title">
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
              Label ပုံရွေးပါ
            </h2>
            <p className="mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/70">
              ပါဝင်ပစ္စည်းတွေကို နားလည်ဖို့ ပုံတစ်ပုံရွေးပါ။
            </p>
          </div>
          <span
            aria-hidden="true"
            className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-pill border border-border bg-surface text-primary shadow-[0_4px_12px_-6px_rgba(38,51,44,0.25)]"
          >
            <ScanIcon className="h-6 w-6" />
          </span>
        </div>
        <label
          htmlFor="scan-image"
          className="relative mt-5 flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-panel border-2 border-dashed border-primary/25 bg-surface/85 px-4 text-center transition-colors hover:border-primary hover:bg-surface focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary"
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
            ref={inputRef}
            id="scan-image"
            type="file"
            accept="image/jpeg,image/png,.jpg,.jpeg,.png"
            className="sr-only"
            onChange={(event) => void handleFile(event.target.files?.[0])}
            disabled={busy}
            aria-busy={busy}
          />
        </label>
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
