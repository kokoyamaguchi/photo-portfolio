"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { getHasNavigatedAwayFromHome } from "@/lib/intro-state";

type Phase = "video" | "blur" | "transitioning" | "done";

const BLUR_HOLD_MS = 2500;
const BLUR_TRANSITION_MS = 800;
const FADE_OUT_MS = 700;

export function LandingVideo({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("video");
  const [shouldShow, setShouldShow] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (getHasNavigatedAwayFromHome()) {
      onComplete?.();
      setShouldShow(false);
    } else {
      setShouldShow(true);
    }
  }, [onComplete]);

  const goToBlur = useCallback(() => {
    setPhase("blur");
  }, []);

  const handleVideoEnded = useCallback(() => {
    goToBlur();
  }, [goToBlur]);

  const handleSkipIntro = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    goToBlur();
  }, [goToBlur]);

  useEffect(() => {
    if (phase !== "blur") return;
    const t = setTimeout(() => setPhase("transitioning"), BLUR_HOLD_MS);
    return () => clearTimeout(t);
  }, [phase]);

  const handleComplete = useCallback(() => {
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (phase !== "transitioning") return;
    const doneTimer = setTimeout(() => {
      setPhase("done");
      handleComplete();
    }, FADE_OUT_MS + 50);
    return () => clearTimeout(doneTimer);
  }, [phase, handleComplete]);

  if (phase === "done" || shouldShow === false || shouldShow === null) return null;

  const isBlurring = phase === "blur";
  const isFadingOut = phase === "transitioning";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center transition-opacity ease-out"
      style={{
        opacity: isFadingOut ? 0 : 1,
        transitionDuration: `${FADE_OUT_MS}ms`,
      }}
      aria-hidden
    >
      {/* Title: visible during video and blur; fades white→black with blur phase */}
      <div
        className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-0 leading-none tracking-wide drop-shadow-sm ${
          phase === "video" || isBlurring || isFadingOut ? "opacity-100" : "opacity-0"
        } ${isBlurring || isFadingOut ? "text-black" : "text-white/90"}`}
        style={{
          fontSize: "calc(0.875rem * 4)",
          transition: `color ${BLUR_TRANSITION_MS}ms ease-out`,
        }}
      >
        <span style={{ fontFamily: "var(--font-monsieur-la-doulaise), serif" }}>
          Maria Aiko
        </span>
        <span
          className="uppercase font-medium -mt-0.5"
          style={{
            fontFamily: "var(--font-cutive-mono), monospace",
            fontSize: "calc(0.875rem * 4 / 3)",
          }}
        >
          Photography
        </span>
      </div>

      {/* Skip intro: only while video is playing */}
      {phase === "video" && (
        <button
          type="button"
          onClick={handleSkipIntro}
          className="absolute bottom-6 right-6 z-10 rounded-md border border-white/60 bg-black/30 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/50 hover:border-white/80"
          aria-label="Skip intro and go to portfolio"
        >
          Skip intro
        </button>
      )}

      {/* White overlay: fades in over video during blur phase */}
      <div
        className="absolute inset-0 z-[5] bg-white"
        style={{
          opacity: isBlurring || isFadingOut ? 1 : 0,
          transition: `opacity ${BLUR_TRANSITION_MS}ms ease-out`,
        }}
        aria-hidden
      />

      {/* Video: blurs as it ends, then fades with container */}
      <div
        className="absolute inset-0 transition-all ease-out"
        style={{
          opacity: phase === "video" || isBlurring ? 1 : 0,
          filter: isBlurring ? `blur(${20}px)` : "blur(0)",
          transitionDuration: isBlurring ? `${BLUR_TRANSITION_MS}ms` : "0ms",
        }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnded}
          aria-label="Landing video"
        >
          <source
            src={process.env.NEXT_PUBLIC_LANDING_VIDEO_URL ?? "/landing-video.mov"}
            type="video/quicktime"
          />
          <source
            src={process.env.NEXT_PUBLIC_LANDING_VIDEO_URL ?? "/landing-video.mov"}
            type="video/mp4"
          />
        </video>
      </div>
    </div>
  );
}
