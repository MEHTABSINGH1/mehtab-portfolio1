"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Thin gradient bar at the top of the page that fills as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent2 to-accent"
    />
  );
}

/** Soft light that follows the cursor across the whole page (desktop only). */
export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      ref.current?.style.setProperty("--x", `${e.clientX}px`);
      ref.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 hidden [@media(pointer:fine)]:block"
      style={{ background: "radial-gradient(500px circle at var(--x, -999px) var(--y, -999px), rgb(124 156 255 / 0.07), transparent 60%)" }}
    />
  );
}

/** Card that tilts in 3D toward the cursor, with a moving glare. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-5, 5]), { stiffness: 200, damping: 20 });
  const glare = useTransform([x, y], ([gx, gy]: number[]) =>
    `radial-gradient(600px circle at ${gx * 100}% ${gy * 100}%, rgb(255 255 255 / 0.06), transparent 45%)`,
  );
  return (
    <motion.div
      className={`relative [transform-style:preserve-3d] ${className ?? ""}`}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
    >
      {children}
      <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 rounded-[1.25rem]" />
    </motion.div>
  );
}

/** Spoken introduction on the visitor's first click (from the original site), with a mute toggle. */
const INTRO =
  "Hello! I'm Mehtab Singh, an A I and machine learning engineer from Amritsar, starting my M Tech in Data Science and A I at I I I T Dharwad. " +
  "I research multilingual language models for Indian languages, learned routing on road networks, and vision models that work in the real world. Welcome to my portfolio!";

export function VoiceIntro() {
  const [muted, setMuted] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    setMuted(localStorage.getItem("voiceMuted") === "1");
    const play = () => {
      if (sessionStorage.getItem("voicePlayed") || localStorage.getItem("voiceMuted") === "1") return;
      sessionStorage.setItem("voicePlayed", "1");
      const u = new SpeechSynthesisUtterance(INTRO);
      u.rate = 0.98;
      u.pitch = 1.05;
      const voices = window.speechSynthesis.getVoices();
      const v = voices.find((x) => /en-(IN|GB|US)/.test(x.lang) && /Google|Natural|Neural/i.test(x.name)) ?? voices.find((x) => x.lang.startsWith("en"));
      if (v) u.voice = v;
      u.onstart = () => setSpeaking(true);
      u.onend = u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
    };
    document.addEventListener("pointerdown", play, { once: true });
    return () => document.removeEventListener("pointerdown", play);
  }, []);

  function toggle() {
    const next = !muted;
    setMuted(next);
    localStorage.setItem("voiceMuted", next ? "1" : "0");
    if (next) window.speechSynthesis?.cancel();
  }

  return (
    <button
      onClick={toggle}
      aria-label={muted ? "Turn voice intro on" : "Turn voice intro off"}
      title={muted ? "Voice intro off" : "Voice intro on"}
      className="fixed bottom-5 left-5 z-50 flex h-11 items-center gap-2 rounded-full border border-line bg-surface/80 px-4 text-xs text-muted backdrop-blur-md transition-colors hover:text-white"
    >
      <span className="flex h-4 items-end gap-[3px]">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-accent2"
            animate={speaking ? { height: [4, 16, 6, 12, 4] } : { height: muted ? 3 : 6 }}
            transition={speaking ? { duration: 0.9, repeat: Infinity, delay: i * 0.12 } : { duration: 0.3 }}
          />
        ))}
      </span>
      {muted ? "Voice off" : speaking ? "Speaking…" : "Voice on"}
    </button>
  );
}
