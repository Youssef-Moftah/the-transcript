"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const MolecularDnaHero = dynamic(() => import("./MolecularDnaHero"), { ssr: false });

export default function Hero({
  line1,
  line2,
  intro,
  compact = false,
  children,
}: {
  line1: string;
  line2: string;
  intro: string;
  compact?: boolean;
  children?: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".reveal", {
        yPercent: 110,
        duration: 1.05,
        ease: "power4.out",
        stagger: 0.14,
      });
      gsap.from(".fade", { opacity: 0, y: 12, duration: 0.85, delay: 0.45, ease: "power3.out" });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className={`relative overflow-hidden ${
        compact ? "pb-16 pr-6 pt-28 md:pb-24 md:pt-32" : "flex min-h-[92vh] flex-col justify-center pb-14 pr-6 pt-28"
      }`}
    >
      <div className="grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="fade mb-5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[#9EA3AB]">
            Independent Student-Led Biotechnology Journal
          </p>
          <h1 className="font-serif text-[clamp(3rem,7.2vw,6.2rem)] leading-[0.94] tracking-[-0.025em] text-[#F2EFE9]">
            <span className="mask">
              <span className="reveal">{line1}</span>
            </span>
            <span className="mask mt-2 font-serif text-[clamp(1.65rem,3vw,2.65rem)] italic leading-[1.15] text-[#C28E54]">
              <span className="reveal">{line2}</span>
            </span>
          </h1>
          <p className="fade mt-7 max-w-xl text-base leading-relaxed text-[#A7ACB5] md:text-lg">
            {intro}
          </p>
          <div className="fade">{children}</div>
        </div>

        <div className="relative h-[380px] md:h-[500px]">
          <MolecularDnaHero />
          <span className="pointer-events-none absolute bottom-1 right-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#9EA3AB]/60">
            5&apos; → 3&apos; · B-DNA · 10.5 BP/TURN
          </span>
        </div>
      </div>
    </section>
  );
}
