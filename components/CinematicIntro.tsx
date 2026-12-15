"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import BrandLogo from "./BrandLogo";

const KEY = "tt-intro-seen-v2";

/**
 * Architectural Editorial Opening Sequence inspired by dakshgajjar.com & A24.
 * Razor-thin 0.75px hairlines sweep across an obsidian canvas to unveil THE TRANSCRIPT.
 * Plays once per session, respects prefers-reduced-motion, and supports instant Skip.
 */
export default function CinematicIntro() {
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(KEY) === "1") return;
    } catch {
      return;
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || !rootRef.current) return;
    const root = rootRef.current;
    const hLines = root.querySelectorAll(".intro-hline");
    const vLines = root.querySelectorAll(".intro-vline");
    const mark = root.querySelector(".intro-mark");
    const sub = root.querySelector(".intro-sub");

    gsap.set(hLines, { scaleX: 0, transformOrigin: "left center" });
    gsap.set(vLines, { scaleY: 0, transformOrigin: "top center" });
    gsap.set(mark, { yPercent: 100, opacity: 0 });
    gsap.set(sub, { opacity: 0, y: 8 });

    const done = () => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      setVisible(false);
    };

    const tl = gsap.timeline({ onComplete: done });
    tlRef.current = tl;

    tl.to(hLines, { scaleX: 1, duration: 0.75, stagger: 0.08, ease: "power3.inOut" })
      .to(vLines, { scaleY: 1, duration: 0.65, stagger: 0.08, ease: "power3.inOut" }, "-=0.5")
      .to(mark, { yPercent: 0, opacity: 1, duration: 0.75, ease: "power4.out" }, "-=0.25")
      .to(sub, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.35")
      .to(root, { yPercent: -100, duration: 0.78, ease: "power4.inOut", delay: 0.5 });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        tl.kill();
        done();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      tl.kill();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="The Transcript opening sequence"
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#090A0C] text-[#F2EFE9]"
    >
      {/* Architectural editorial hairlines */}
      <div className="pointer-events-none absolute inset-0">
        <div className="intro-hline absolute inset-x-0 top-[24%] h-px bg-[#F2EFE9]/10" />
        <div className="intro-hline absolute inset-x-0 bottom-[24%] h-px bg-[#F2EFE9]/10" />
        <div className="intro-vline absolute inset-y-0 left-[14%] w-px bg-[#F2EFE9]/10" />
        <div className="intro-vline absolute inset-y-0 right-[14%] w-px bg-[#F2EFE9]/10" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="overflow-hidden py-1">
          <div className="intro-mark">
            <BrandLogo variant="primary" polarity="light" size="lg" />
          </div>
        </div>
        <p className="intro-sub mt-4 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[#9EA3AB]">
          5&apos; → 3&apos; · Independent Biotechnology Journal
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          tlRef.current?.kill();
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {}
          setVisible(false);
        }}
        className="absolute bottom-7 right-7 z-20 border border-[#F2EFE9]/20 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#F2EFE9]/80 transition-colors hover:border-[#C28E54] hover:text-[#F2EFE9]"
      >
        Skip →
      </button>
    </div>
  );
}
