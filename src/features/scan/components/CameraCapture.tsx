import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { CameraIcon } from "@/components/icons/CameraIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { cn } from "@/lib/utils";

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

interface CameraCaptureProps {
  onCapture: (file: File) => Promise<void>;
  onClose: () => void;
  onChooseImage: () => void;
}

/**
 * In-app camera viewfinder for one label capture.
 *
 * The stream is requested with `getUserMedia` and always released when the
 * view closes, when a capture is taken, or when the component unmounts. The
 * canvas capture produces the same JPEG `File` the upload path validates, so
 * the scan state machine and service boundary are unchanged.
 */
export const CameraCapture = ({
  onCapture,
  onClose,
  onChooseImage,
}: CameraCaptureProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<CameraStatus>("starting");
  const [errorKind, setErrorKind] = useState<CameraErrorKind | null>(null);
  const [attempt, setAttempt] = useState(0);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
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

  const handleClose = () => {
    stopStream();
    onClose();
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
    await onCapture(file);
  };

  const copy = errorKind ? CAMERA_ERROR_COPY[errorKind] : null;

  return (
    <section
      aria-labelledby="camera-title"
      aria-busy={status === "starting" || status === "capturing"}
      className="rounded-panel border border-border bg-surface p-4 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold leading-5 text-primary">
            ကင်မရာ
          </p>
          <h3
            id="camera-title"
            className="mt-1 text-[18px] font-bold leading-7 text-text"
          >
            Label ကို ကင်မရာနဲ့ ရိုက်ပါ
          </h3>
        </div>
        <Button
          type="button"
          variant="secondary"
          size="icon"
          onClick={handleClose}
          disabled={status === "capturing"}
          aria-label="ကင်မရာပိတ်မည်"
          title="ကင်မရာပိတ်မည်"
          className="shrink-0"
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
        </Button>
      </div>

      <div
        className={cn(
          "relative mt-4 aspect-[4/3] overflow-hidden rounded-card border border-border bg-text/90",
          errorKind && "hidden",
        )}
      >
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          aria-label="ကင်မရာ တိုက်ရိုက်မြင်ကွင်း"
          className="h-full w-full object-contain"
        />
        {status === "starting" && (
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-text/80 px-4 text-center text-surface"
          >
            <Spinner
              aria-label="ကင်မရာဖွင့်နေသည်"
              className="size-6 text-surface"
            />
            <p className="text-[14px] leading-5">ကင်မရာဖွင့်နေပါတယ်…</p>
          </div>
        )}
        {status === "capturing" && (
          <div className="absolute inset-0 flex items-center justify-center bg-text/60 px-4 text-center text-surface">
            <p role="status" className="text-[14px] font-semibold leading-5">
              ဓာတ်ပုံကို ပြင်ဆင်နေပါတယ်…
            </p>
          </div>
        )}
      </div>

      {copy ? (
        <>
          <Alert variant="destructive" className="mt-4">
            <AlertTitle>{copy.title}</AlertTitle>
            <AlertDescription>{copy.description}</AlertDescription>
          </Alert>
          <div className="mt-4 flex flex-col gap-2 min-[360px]:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="min-h-12 flex-1"
            >
              ပိတ်မည်
            </Button>
            <Button
              type="button"
              onClick={() => setAttempt((value) => value + 1)}
              className="min-h-12 flex-1"
            >
              ထပ်စမ်းမည်
            </Button>
          </div>
          <Button
            type="button"
            variant="secondary"
            onClick={onChooseImage}
            className="mt-2 min-h-12 w-full"
          >
            <ImageIcon className="h-5 w-5" />
            ပုံရွေးမည်
          </Button>
        </>
      ) : (
        <>
          <p className="mt-3 text-center text-[13px] leading-5 text-muted">
            Label စာသားအားလုံး ပြည့်ပြည့်စုံစုံ မြင်ရအောင် ချိန်ပါ။
          </p>
          <Button
            type="button"
            size="lg"
            onClick={() => void capture()}
            disabled={status !== "ready"}
            className="mt-3 w-full"
          >
            <CameraIcon className="h-5 w-5" />
            ဓာတ်ပုံရိုက်မည်
          </Button>
        </>
      )}
    </section>
  );
};
