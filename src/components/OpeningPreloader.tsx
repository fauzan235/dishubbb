"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { SITE_INFO } from "@/data/dinhubData";

type IntroPhase = "video" | "lockup" | "exiting" | "done";

const CANVAS_W = 640;
const CANVAS_H = 360;

export default function OpeningPreloader() {
  const [phase, setPhase] = useState<IntroPhase>("video");
  const [lockupVisible, setLockupVisible] = useState(false);
  const [muted, setMuted] = useState(true);
  const [runKey, setRunKey] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const lockupTriggeredRef = useRef(false);

  const drawChromaFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    if (video.readyState >= 2) {
      ctx.drawImage(video, 0, 0, CANVAS_W, CANVAS_H);
      const frame = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H);
      const d = frame.data;

      // Fast chroma-key + green despill (preserves gold, navy, and white cleanly)
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const maxRB = r > b ? r : b;
        const greenExcess = g - maxRB;

        if (greenExcess > 56 && g > 70) {
          d[i + 3] = 0;
        } else if (greenExcess > 14 && g > 48) {
          const alphaFactor = 1 - (greenExcess - 14) / 42;
          d[i + 3] = Math.max(0, Math.min(255, Math.round(d[i + 3] * alphaFactor)));
          // Despill green edge fringe & soft shadow
          d[i + 1] = Math.min(g, maxRB + 6);
        }
      }

      ctx.putImageData(frame, 0, 0);
    }
  }, []);

  const enterLockup = useCallback(() => {
    if (lockupTriggeredRef.current) return;
    lockupTriggeredRef.current = true;

    // Render final clean frame before pausing
    drawChromaFrame();

    if (videoRef.current && !videoRef.current.paused) {
      try {
        videoRef.current.pause();
      } catch {
        // ignore
      }
    }

    setPhase("lockup");
  }, [drawChromaFrame]);

  const skipAll = useCallback(() => {
    lockupTriggeredRef.current = true;
    setPhase("exiting");
  }, []);

  // Continuous chroma-key render loop during video phase
  useEffect(() => {
    if (phase !== "video") {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    let active = true;
    function renderLoop() {
      if (!active) return;
      drawChromaFrame();
      rafRef.current = requestAnimationFrame(renderLoop);
    }
    rafRef.current = requestAnimationFrame(renderLoop);

    // Safety fallback if video stalls or cannot autoplay
    const fallbackId = window.setTimeout(() => {
      enterLockup();
    }, 10500);

    return () => {
      active = false;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.clearTimeout(fallbackId);
    };
  }, [phase, runKey, drawChromaFrame, enterLockup]);

  // Phase 2: Slow, smooth reveal of Logo Kab. Banyumas + Title (2.8s hold)
  useEffect(() => {
    if (phase !== "lockup") return;

    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setLockupVisible(true);
      });
    });

    const exitId = window.setTimeout(() => {
      setPhase("exiting");
    }, 2800);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitId);
    };
  }, [phase]);

  // Phase 3: Slow gentle fade out into dashboard (1.25s)
  useEffect(() => {
    if (phase !== "exiting") return;
    const doneId = window.setTimeout(() => {
      setPhase("done");
    }, 1250);
    return () => window.clearTimeout(doneId);
  }, [phase]);

  // Replay trigger from footer button
  useEffect(() => {
    function handleReplay() {
      lockupTriggeredRef.current = false;
      setLockupVisible(false);
      setMuted(false);
      setPhase("video");
      setRunKey((k) => k + 1);
    }
    window.addEventListener("bms-replay-intro", handleReplay);
    return () => window.removeEventListener("bms-replay-intro", handleReplay);
  }, []);

  // Start playback when entering video phase
  useEffect(() => {
    if (phase === "video" && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          setMuted(true);
          videoRef.current.play().catch(() => enterLockup());
        }
      });
    }
  }, [phase, runKey, enterLockup]);

  function toggleMute() {
    if (!videoRef.current) return;
    const nextMuted = !muted;
    videoRef.current.muted = nextMuted;
    setMuted(nextMuted);
  }

  if (phase === "done") return null;

  const isVideoPhase = phase === "video";
  const isExiting = phase === "exiting";

  return (
    <div
      key={runKey}
      aria-label="Pembukaan Dinas Perhubungan Kabupaten Banyumas"
      style={{
        background:
          "radial-gradient(circle at 50% 46%, #ffffff 0%, #f1f5f9 65%, #e2e8f0 100%)",
      }}
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? "opacity-0 scale-[1.03] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Offscreen source video (avoid display:none so browser decodes every frame smoothly) */}
      <video
        ref={videoRef}
        src="/videos/intro-dishub-gs.mp4"
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        onEnded={enterLockup}
        onError={enterLockup}
        className="fixed -left-[9999px] top-0 w-px h-px opacity-0 pointer-events-none"
      />

      {/* Centered Transparent Stage — Zero box, zero green/white gap */}
      <div className="relative w-full max-w-3xl mx-auto px-4 flex items-center justify-center">
        <div
          className={`flex flex-col sm:flex-row items-center justify-center transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVideoPhase ? "gap-0" : "gap-4 sm:gap-5"
          }`}
        >
          {/* Paired Emblem Area */}
          <div
            className={`flex items-center justify-center transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVideoPhase ? "gap-0" : "gap-3 sm:gap-4"
            }`}
          >
            {/* 1. Chroma-Keyed Transparent Canvas (shrinks smoothly into centered Dishub emblem) */}
            <div
              className={`overflow-hidden flex items-center justify-center transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVideoPhase
                  ? "w-[330px] h-[186px] sm:w-[500px] sm:h-[282px]"
                  : "w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full"
              }`}
            >
              <canvas
                ref={canvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                className={`transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVideoPhase
                    ? "w-full h-full object-contain scale-100"
                    : "w-full h-full object-cover scale-[1.52]"
                }`}
              />
            </div>

            {/* 2. Logo Kabupaten Banyumas smoothly fades & glides in beside Dishub + Mascot */}
            {!isVideoPhase && (
              <div
                className={`w-16 h-16 sm:w-[72px] sm:h-[72px] flex items-center justify-center transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  lockupVisible
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-0 scale-90 translate-y-3"
                }`}
              >
                <img
                  src={SITE_INFO.logo}
                  alt="Logo Kabupaten Banyumas"
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
            )}
          </div>

          {/* 3. Agency Title softly fades & glides in */}
          {!isVideoPhase && (
            <div
              className={`transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-150 ${
                lockupVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-4"
              }`}
            >
              <div className="text-center sm:text-left sm:pl-4 sm:border-l border-slate-300">
                <p className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                  Dinas Perhubungan
                </p>
                <p className="text-xs sm:text-sm font-semibold text-orange-600 mt-1">
                  Pemerintah Kabupaten Banyumas
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Discreet Optional Controls */}
      <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2">
        {isVideoPhase && (
          <button
            type="button"
            onClick={toggleMute}
            className="px-3 py-1.5 rounded-full bg-slate-900/10 hover:bg-slate-900/15 text-xs font-medium text-slate-700 transition-colors"
          >
            {muted ? "🔇 Suara" : "🔊 Suara Aktif"}
          </button>
        )}
        <button
          type="button"
          onClick={skipAll}
          className="px-4 py-1.5 rounded-full bg-slate-900/80 hover:bg-orange-600 text-xs font-semibold text-white transition-colors"
        >
          Lewati →
        </button>
      </div>
    </div>
  );
}
