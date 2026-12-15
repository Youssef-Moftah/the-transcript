"use client";
import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import BrandLogo from "./BrandLogo";

/** Elastic SVG string: drag it, release, and it snaps back with GSAP elastic easing. */
export default function PhysicsFooter() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const dragging = useRef(false);
  const W = 1000, Y = 60;
  const draw = (x: number, y: number) => path.current?.setAttribute("d", `M0 ${Y} Q ${x} ${y} ${W} ${Y}`);

  const point = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * 120 };
  };
  const down = (e: React.PointerEvent) => {
    dragging.current = true;
    svg.current!.setPointerCapture(e.pointerId);
    gsap.killTweensOf(state);
  };
  const state = { x: W / 2, y: Y };
  const move = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const p = point(e);
    state.x = p.x; state.y = Math.max(0, Math.min(120, p.y));
    draw(state.x, state.y * 2 - Y);
  };
  const up = () => {
    if (!dragging.current) return;
    dragging.current = false;
    gsap.to(state, {
      y: Y, x: W / 2, duration: 1.6, ease: "elastic.out(1.1, 0.25)",
      onUpdate: () => draw(state.x, state.y * 2 - Y),
    });
  };

  return (
    <footer
      id="app-footer"
      className="surface-dark border-t border-[#23262C] bg-[#090A0C] pb-10 pl-10 pr-6 pt-16 text-[#F2EFE9] md:pl-64"
    >
      <div className="max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[#9EA3AB]">
              Interactive Colophon
            </p>
            <p className="mt-2 font-serif text-[clamp(2.4rem,6vw,5rem)] leading-none">
              Pull the strand.
            </p>
          </div>
          <BrandLogo variant="primary" polarity="light" size="sm" showTagline />
        </div>

        <svg
          ref={svg}
          viewBox={`0 0 ${W} 120`}
          className="h-24 w-full cursor-grab touch-none active:cursor-grabbing"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <path ref={path} d={`M0 ${Y} Q ${W / 2} ${Y} ${W} ${Y}`} stroke="#C28E54" strokeWidth="2" fill="none" />
          <rect x="0" y="0" width={W} height="120" fill="transparent" />
        </svg>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-[#9EA3AB]">
          <span>© THE TRANSCRIPT — written by students, edited by students.</span>
          <div className="flex flex-wrap gap-6">
            <Link href="/articles" className="hover:text-[#F2EFE9]">Articles</Link>
            <Link href="/podcast" className="hover:text-[#F2EFE9]">Podcast</Link>
            <Link href="/publishers" className="hover:text-[#F2EFE9]">Publishers</Link>
            <Link href="/about" className="hover:text-[#F2EFE9]">About</Link>
            <Link href="/create" className="text-[#C28E54] hover:opacity-80">Write for us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
