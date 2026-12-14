import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { Link } from "@tanstack/react-router";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { BackIcon } from "@/components/icons/BackIcon";
import { CameraIcon } from "@/components/icons/CameraIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import type { ScanErrorKind } from "../scanState";
import { ScanStatus } from "./ScanStatus";

type CameraStatus = "starting" | "ready" | "capturing" | "error";

type CameraErrorKind =
  | "unsupported"
  | "insecure-context"
  | "denied"
  | "not-found"
  | "busy"
  | "capture-failed"
  | "unavailable";

const CAMERA_ERROR_COPY: Record<
  CameraErrorKind,
  { title: string; description: string }
> = {
  unsupported: {
    title: "ကင်မရာ မရနိုင်ပါ",
    description: "ဤဘရောက်ဇာတွင် ကင်မရာကို မပံ့ပိုးပါ။ ပုံရွေးခြင်းကို သုံးပါ။",
  },
  "insecure-context": {
    title: "ကင်မရာ မရနိုင်ပါ",
    description: "ကင်မရာအသုံးပြုရန် HTTPS လိုအပ်ပါသည်။ ပုံရွေးခြင်းကို သုံးပါ။",
  },
  denied: {
    title: "ကင်မရာ အသုံးပြုခွင့် မရပါ",
    description: "ဘရောက်ဇာ ဆက်တင်တွင် ကင်မရာအသုံးပြုခွင့်ပြုပြီး ထပ်စမ်းပါ။",
  },
  "not-found": {
    title: "ကင်မရာ မတွေ့ပါ",
    description: "ဤစက်ပစ္စည်းတွင် အသုံးပြုနိုင်သော ကင်မရာ မရှိပါ။ ပုံရွေးခြင်းကို သုံးပါ။",
  },
  busy: {
    title: "ကင်မရာ အသုံးပြုနေပါသည်",
    description: "အခြား app တစ်ခုက ကင်မရာကို အသုံးပြုနေပါသည်။ ပိတ်ပြီး ထပ်စမ်းပါ။",
  },
  "capture-failed": {
    title: "ဓာတ်ပုံ မရိုက်နိုင်ပါ",
    description: "ထပ်စမ်းပါ သို့မဟုတ် ပုံရွေးခြင်းကို သုံးပါ။",
  },
  unavailable: {
    title: "ကင်မရာ မရနိုင်ပါ",
    description: "ကင်မရာကို ဖွင့်မရပါ။ ထပ်စမ်းပါ သို့မဟုတ် ပုံရွေးခြင်းကို သုံးပါ။",
  },
};

const mapCameraError = (error: unknown): CameraErrorKind => {
  if (!(error instanceof DOMException)) return "unavailable";

  switch (error.name) {
    case "NotAllowedError":
    case "SecurityError":
      return "denied";
    case "NotFoundError":
    case "DevicesNotFoundError":
      return "not-found";
    case "NotReadableError":
    case "TrackStartError":
    case "AbortError":
      return "busy";
    default:
      return "unavailable";
  }
};

const FrameCorners = () => {
  const base = "absolute h-10 w-10 border-white/80";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-5 top-[18%] bottom-[22%]"
    >
      <span
        className={`${base} left-0 top-0 rounded-tl-[12px] border-l-[3px] border-t-[3px]`}
      />
      <span
        className={`${base} right-0 top-0 rounded-tr-[12px] border-r-[3px] border-t-[3px]`}
      />
      <span
        className={`${base} bottom-0 left-0 rounded-bl-[12px] border-b-[3px] border-l-[3px]`}
      />
      <span
        className={`${base} bottom-0 right-0 rounded-br-[12px] border-b-[3px] border-r-[3px]`}
      />
    </div>
  );
};

interface CameraViewProps {
  onCapture: (file: File) => Promise<boolean>;
  scanError: ScanErrorKind | null;
}

/**
 * Full-screen, camera-first scan view. It requests one rear-facing stream,
 * captures a JPEG through the same validation boundary as gallery input, and
 * always releases the tracks before handing the file back or unmounting.
 */
export const CameraView = ({ onCapture, scanError }: CameraViewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<CameraStatus>("starting");
  const [errorKind, setErrorKind] = useState<CameraErrorKind | null>(null);
  const [attempt, setAttempt] = useState(0);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  useEffect(() => {
    let active = true;

    const startCamera = async () => {
      setStatus("starting");
      setErrorKind(null);
      stopStream();

      if (!navigator.mediaDevices?.getUserMedia) {
        setErrorKind("unsupported");
        setStatus("error");
        return;
      }

      if (!window.isSecureContext) {
        setErrorKind("insecure-context");
        setStatus("error");
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
        });

        if (!active) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        const video = videoRef.current;
        if (!video) {
          stopStream();
          setErrorKind("unavailable");
          setStatus("error");
          return;
        }

        video.srcObject = stream;
        try {
          await video.play();
        } catch {
          // Muted, inline playback is permitted; a rejected play() is not
          // fatal because the captured frame comes from the video element.
        }
        if (active) setStatus("ready");
      } catch (error) {
        if (!active) return;
        stopStream();
        setErrorKind(mapCameraError(error));
        setStatus("error");
      }
    };

    void startCamera();

    return () => {
      active = false;
      stopStream();
    };
  }, [attempt, stopStream]);

  const openGallery = () => {
    if (status === "starting" || status === "capturing") return;
    galleryInputRef.current?.click();
  };

  const capture = async () => {
    const video = videoRef.current;
    if (
      !video ||
      status !== "ready" ||
      video.videoWidth === 0 ||
      video.videoHeight === 0
    ) {
      return;
    }

    setStatus("capturing");
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");

    if (!context) {
      stopStream();
      setErrorKind("unavailable");
      setStatus("error");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/jpeg", 0.92);
    });

    if (!blob) {
      stopStream();
      setErrorKind("capture-failed");
      setStatus("error");
      return;
    }

    const file = new File([blob], `label-${Date.now()}.jpg`, {
      type: "image/jpeg",
    });
    stopStream();

    const accepted = await onCapture(file);
    if (!accepted) setAttempt((value) => value + 1);
  };

  const handleGalleryFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset the native value so choosing the same file again still fires.
    event.target.value = "";
    if (!file) return;

    setStatus("capturing");
    stopStream();
    const accepted = await onCapture(file);
    if (!accepted) setAttempt((value) => value + 1);
  };

  const copy = errorKind ? CAMERA_ERROR_COPY[errorKind] : null;
  const canRetry =
    errorKind !== "unsupported" && errorKind !== "insecure-context";

  return (
    <main
      aria-busy={status === "capturing"}
      className="h-dvh w-full overflow-hidden bg-text text-white"
    >
      <h1 className="sr-only">Label ကို ရိုက်ပါ</h1>

      <div className="relative mx-auto flex h-full w-full max-w-[560px] flex-col overflow-hidden bg-text">
        <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <Link
            to="/"
            onClick={stopStream}
            data-scan-back-link
            aria-label="ပင်မစာမျက်နှာသို့ ပြန်သွားရန်"
            className="flex h-11 w-11 items-center justify-center rounded-input border border-white/30 bg-text/75 text-white transition-colors hover:bg-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <BackIcon />
          </Link>

          <button
            type="button"
            onClick={openGallery}
            disabled={status === "starting" || status === "capturing"}
            aria-label="ပုံရွေးမည်"
            className="flex h-11 w-11 items-center justify-center rounded-input border border-white/30 bg-text/75 text-white transition-colors hover:bg-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60"
          >
            <ImageIcon className="h-5 w-5" />
          </button>
        </div>

        {copy ? (
          <div className="flex flex-1 items-center justify-center px-4 pb-8 pt-24">
            <div className="w-full max-w-md rounded-panel border border-border bg-surface p-5 text-text shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]">
              <Alert
                variant="destructive"
                icon={<CameraIcon className="h-4 w-4" />}
              >
                <AlertTitle>{copy.title}</AlertTitle>
                <AlertDescription>{copy.description}</AlertDescription>
              </Alert>

              <button
                type="button"
                onClick={openGallery}
                className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-primary px-4 text-[15px] font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ImageIcon className="h-5 w-5" />
                ပုံရွေးမည်
              </button>

              {canRetry && (
                <button
                  type="button"
                  onClick={() => setAttempt((value) => value + 1)}
                  className="mt-2 flex min-h-12 w-full items-center justify-center rounded-pill border border-border bg-surface px-4 text-[14px] font-semibold text-text transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  ထပ်စမ်းမည်
                </button>
              )}

              <p className="mt-3 text-center text-[12px] leading-4 text-muted">
                JPG, JPEG, PNG · ပုံတစ်ပုံ
              </p>
            </div>
          </div>
        ) : (
          <div className="relative flex-1 overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              aria-label="ကင်မရာ တိုက်ရိုက်မြင်ကွင်း"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <FrameCorners />

            {status === "starting" && (
              <div
                role="status"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-text px-6 text-center text-white"
              >
                <Spinner
                  aria-label="ကင်မရာဖွင့်နေသည်"
                  className="size-7 text-white"
                />
                <p className="text-[14px] leading-5">ကင်မရာဖွင့်နေပါတယ်…</p>
              </div>
            )}

            {status === "capturing" && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-text/85 px-6 text-center text-white">
                <p role="status" className="text-[14px] font-semibold leading-5">
                  ဓာတ်ပုံကို ပြင်ဆင်နေပါတယ်…
                </p>
              </div>
            )}
          </div>
        )}

        {!copy && (
          <div className="relative z-10 bg-text px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 text-white">
            {scanError && (
              <div className="mb-3 rounded-card bg-surface px-3 py-2">
                <ScanStatus error={scanError} />
              </div>
            )}

            <p className="text-center text-[13px] leading-5 text-white/80">
              Label စာသားအားလုံး ပြည့်ပြည့်စုံစုံ မြင်ရအောင် ချိန်ပါ။
            </p>

            <div className="mt-3 flex items-center justify-center">
              <button
                type="button"
                data-camera-shutter
                onClick={() => void capture()}
                disabled={status !== "ready"}
                aria-label="ဓာတ်ပုံရိုက်မည်"
                className="flex h-[82px] w-[82px] items-center justify-center rounded-pill border-[3px] border-white/80 bg-transparent p-1.5 transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-95 disabled:opacity-60"
              >
                <span className="h-full w-full rounded-pill bg-white" />
              </button>
            </div>

            <p className="mt-2 text-center text-[12px] leading-4 text-white/70">
              ပုံတစ်ပုံသာ · JPG, JPEG, PNG
            </p>
          </div>
        )}
      </div>

      <input
        ref={galleryInputRef}
        type="file"
        accept="image/jpeg,image/png,.jpg,.jpeg,.png"
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        onChange={(event) => void handleGalleryFile(event)}
      />
    </main>
  );
};
