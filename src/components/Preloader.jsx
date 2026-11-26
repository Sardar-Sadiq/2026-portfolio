import React, { useEffect, useRef, useState } from "react";

/**
 * Preloader — Plays Luffy Gear 5 jumping GIF for exact 3 jumps,
 * then fades out smoothly into the main home page.
 *
 * public/luffygear5.gif has 12 frames at 100ms each = 1200ms per jump cycle.
 */
const JUMP_DURATION_MS = 1200;
const JUMP_COUNT = 3;
const TOTAL_ANIMATION_TIME = JUMP_DURATION_MS * JUMP_COUNT; // 3600ms (exact 3 jumps)
const FADE_OUT_TIME = 500;

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState("show");
  const imgRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Wait for the GIF to load, count exact 3 jumps, then fade out
  useEffect(() => {
    const img = imgRef.current;
    let fadeTimer;
    let doneTimer;
    let started = false;

    const startTimers = () => {
      if (started) return;
      started = true;

      fadeTimer = setTimeout(() => {
        setPhase("fade");
      }, TOTAL_ANIMATION_TIME);

      doneTimer = setTimeout(() => {
        setPhase("done");
        onCompleteRef.current?.();
      }, TOTAL_ANIMATION_TIME + FADE_OUT_TIME);
    };

    if (img?.complete) {
      startTimers();
    } else if (img) {
      img.addEventListener("load", startTimers, { once: true });
      img.addEventListener("error", startTimers, { once: true });
    }

    return () => {
      img?.removeEventListener("load", startTimers);
      img?.removeEventListener("error", startTimers);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#000",
        opacity: phase === "fade" ? 0 : 1,
        transition:
          phase === "fade"
            ? `opacity ${FADE_OUT_TIME}ms ease-in-out`
            : "none",
        pointerEvents: phase === "fade" ? "none" : "auto",
      }}
    >
      {/* ── 1. Blurred radial glow orbs (matches BackgroundLayer) ── */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          left: "-10%",
          width: "50vw",
          height: "50vw",
          borderRadius: "50%",
          background: "rgba(63,63,70,0.1)",
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-15%",
          width: "60vw",
          height: "60vw",
          borderRadius: "50%",
          background: "rgba(23,37,84,0.05)",
          filter: "blur(140px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "5%",
          width: "45vw",
          height: "45vw",
          borderRadius: "50%",
          background: "rgba(63,63,70,0.05)",
          filter: "blur(110px)",
          pointerEvents: "none",
        }}
      />

      {/* ── 2. Dot grid ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.15,
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />

      {/* ── 3. Noise texture overlay ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          backgroundImage: "url('https://www.ui-layouts.com/noise.gif')",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── 4. Luffy Gear 5 Jumping GIF Preloader ── */}
      <div
        className="relative z-[2] flex items-center justify-center select-none -translate-y-8"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%), linear-gradient(to bottom, black 82%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%), linear-gradient(to bottom, black 82%, transparent 100%)",
          maskComposite: "intersect",
        }}
      >
        <img
          ref={imgRef}
          src="/luffygear5.gif"
          alt="Loading..."
          draggable={false}
          className="w-[260px] sm:w-[320px] md:w-[360px] h-auto object-contain pointer-events-none"
        />
      </div>
    </div>
  );
}
