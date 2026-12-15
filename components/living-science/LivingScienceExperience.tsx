"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Eye,
  EyeOff,
  GitCompare,
  GraduationCap,
  Maximize2,
  RotateCcw,
} from "lucide-react";
import { SPECIMENS, getSpecimenById, type SpecimenId } from "@/lib/specimens";

const SpecimenModel3D = dynamic(() => import("./SpecimenModel3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[#9EA3AB]">
      Initializing 3D specimen...
    </div>
  ),
});

interface Props {
  initialSpecimenId?: SpecimenId;
  customTagline?: string;
}

export default function LivingScienceExperience({
  initialSpecimenId = "dna",
  customTagline,
}: Props) {
  const [specimenId, setSpecimenId] = useState<SpecimenId>(initialSpecimenId);
  const [expanded, setExpanded] = useState(false);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [mode, setMode] = useState<"free" | "guided" | "quiz" | "compare">("free");
  const [guidedIndex, setGuidedIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const explorerRef = useRef<HTMLDivElement>(null);
  const specimen = getSpecimenById(specimenId);
  const activeHotspot =
    specimen.hotspots.find((h) => h.id === selectedHotspotId) ?? specimen.hotspots[0];

  // Lock body scroll & animate GSAP entrance when expanded
  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (explorerRef.current) {
      gsap.fromTo(
        explorerRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }
      );
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  const switchSpecimen = (id: SpecimenId) => {
    setSpecimenId(id);
    setSelectedHotspotId(null);
    setGuidedIndex(0);
    setQuizAnswer(null);
    if (mode === "compare" && !getSpecimenById(id).comparison) {
      setMode("free");
    }
    setResetSignal((n) => n + 1);
  };

  const openExplorer = (id?: SpecimenId) => {
    if (id) switchSpecimen(id);
    setExpanded(true);
  };

  const startGuidedTour = () => {
    setMode("guided");
    setGuidedIndex(0);
    setSelectedHotspotId(specimen.hotspots[0]?.id ?? null);
  };

  const stepGuided = (dir: -1 | 1) => {
    const next = (guidedIndex + dir + specimen.hotspots.length) % specimen.hotspots.length;
    setGuidedIndex(next);
    setSelectedHotspotId(specimen.hotspots[next]?.id ?? null);
  };

  return (
    <>
      {/* ==================== COMPACT HOMEPAGE FEATURED SPECIMEN ==================== */}
      <div className="relative flex flex-col">
        <div
          role="button"
          tabIndex={0}
          onClick={() => openExplorer()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openExplorer();
            }
          }}
          aria-label={`Explore ${specimen.name} in 3D`}
          className="group relative h-[380px] w-full cursor-pointer overflow-hidden border border-[#F2EFE9]/10 bg-[radial-gradient(circle_at_50%_45%,rgba(194,142,84,0.09)_0%,rgba(9,10,12,0.95)_70%)] transition-colors hover:border-[#C28E54]/55 md:h-[470px]"
        >
          {!expanded && (
            <SpecimenModel3D
              specimen={specimen}
              expanded={false}
              selectedHotspotId={null}
              showLabels={false}
              resetSignal={resetSignal}
              onSelectHotspot={() => openExplorer()}
            />
          )}

          {/* Top-left editorial specimen tag */}
          <div className="pointer-events-none absolute left-4 top-4">
            <span className="block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[#C28E54]">
              FEATURED SPECIMEN / {specimen.number}
            </span>
            <span className="mt-0.5 block font-serif text-xl text-[#F2EFE9] md:text-2xl">
              {specimen.name}
            </span>
          </div>

          {/* Bottom-left prompt & bottom-right click indicator */}
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
            <span className="max-w-[26ch] text-xs text-[#9EA3AB]">
              {customTagline || specimen.shortPrompt}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-[#F2EFE9]/25 bg-[#090A0C]/80 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#F2EFE9] backdrop-blur-sm transition-colors group-hover:border-[#C28E54] group-hover:text-[#C28E54]">
              <Maximize2 size={11} /> Click to explore
            </span>
          </div>
        </div>

        {/* Subtle Curated Specimen Switcher Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#9EA3AB]">
            The Living Science Experience
          </span>
          <div className="flex flex-wrap gap-1.5">
            {SPECIMENS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => switchSpecimen(s.id)}
                title={`${s.number} · ${s.name}`}
                className={`border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider transition-colors ${
                  s.id === specimenId
                    ? "border-[#C28E54] bg-[#C28E54]/15 text-[#F2EFE9]"
                    : "border-[#F2EFE9]/15 text-[#9EA3AB] hover:border-[#F2EFE9]/40 hover:text-[#F2EFE9]"
                }`}
              >
                {s.number}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== FULL-SCREEN IMMERSIVE SCIENTIFIC EXPLORER ==================== */}
      {expanded && (
        <div
          ref={explorerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`The Living Science Experience — ${specimen.name}`}
          className="surface-dark fixed inset-0 z-[90] flex flex-col bg-[#090A0C] text-[#F2EFE9]"
        >
          {/* Top Lab Header Bar */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 md:px-7">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#C28E54] hover:text-[#C28E54]"
              >
                <ArrowLeft size={13} /> Exit Explorer
              </button>
              <div className="hidden sm:block">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[#C28E54]">
                  THE LIVING SCIENCE EXPERIENCE · SPECIMEN {specimen.number}
                </span>
                <div className="font-serif text-xl leading-none">{specimen.name}</div>
              </div>
            </div>

            {/* Explorer Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-wider hover:border-white/40"
              >
                {showLabels ? <Eye size={13} /> : <EyeOff size={13} />}
                {showLabels ? "Labels On" : "Labels Off"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedHotspotId(null);
                  setResetSignal((n) => n + 1);
                }}
                className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-wider hover:border-white/40"
              >
                <RotateCcw size={13} /> Reset View
              </button>

              <button
                type="button"
                onClick={startGuidedTour}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-wider ${
                  mode === "guided"
                    ? "border-[#C28E54] bg-[#C28E54] text-[#090A0C]"
                    : "border-white/15 hover:border-white/40"
                }`}
              >
                <Compass size={13} /> Guided Tour
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode(mode === "quiz" ? "free" : "quiz");
                  setQuizAnswer(null);
                }}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-wider ${
                  mode === "quiz"
                    ? "border-[#C28E54] bg-[#C28E54] text-[#090A0C]"
                    : "border-white/15 hover:border-white/40"
                }`}
              >
                <GraduationCap size={13} /> Learning Mode
              </button>

              {specimen.comparison && (
                <button
                  type="button"
                  onClick={() => setMode(mode === "compare" ? "free" : "compare")}
                  className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-wider ${
                    mode === "compare"
                      ? "border-[#C28E54] bg-[#C28E54] text-[#090A0C]"
                      : "border-white/15 hover:border-white/40"
                  }`}
                >
                  <GitCompare size={13} /> Compare
                </button>
              )}
            </div>
          </header>

          {/* Main Split Workspace: Dominant 3D Canvas + Contextual Scientific Panel */}
          <div className="grid min-h-0 flex-1 lg:grid-cols-[1.55fr_1fr]">
            {/* Left: Interactive 3D Viewport */}
            <div className="relative min-h-[340px] bg-[radial-gradient(circle_at_48%_45%,#151820_0%,#090A0C_72%)]">
              <SpecimenModel3D
                specimen={specimen}
                expanded
                selectedHotspotId={selectedHotspotId}
                showLabels={showLabels}
                resetSignal={resetSignal}
                onSelectHotspot={(id) => {
                  setSelectedHotspotId(id);
                  if (mode === "quiz" || mode === "compare") setMode("free");
                }}
              />

              {/* Bottom Specimen Collection Dock */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {SPECIMENS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => switchSpecimen(s.id)}
                      className={`border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-wider backdrop-blur-md transition-colors ${
                        s.id === specimenId
                          ? "border-[#C28E54] bg-[#C28E54]/20 text-[#F2EFE9]"
                          : "border-white/15 bg-[#090A0C]/70 text-[#9EA3AB] hover:border-white/40 hover:text-[#F2EFE9]"
                      }`}
                    >
                      {s.number} · {s.name}
                    </button>
                  ))}
                </div>
                <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#9EA3AB] xl:block">
                  Drag to rotate · Scroll to zoom · Click hotspots
                </span>
              </div>
            </div>

            {/* Right: Contextual 6-Layer Scientific Information Panel */}
            <aside className="overflow-y-auto border-t border-white/10 bg-[#0D0F13] p-6 lg:border-l lg:border-t-0 md:p-7">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[#C28E54]">
                {specimen.category} · Specimen {specimen.number}
              </div>
              <h2 className="mt-1.5 font-serif text-3xl leading-tight">{specimen.name}</h2>
              <p className="mt-0.5 font-mono text-xs italic text-[#9EA3AB]">
                {specimen.scientificName}
              </p>

              {/* Guided Tour Banner */}
              {mode === "guided" && (
                <div className="mt-5 border border-[#C28E54]/60 bg-[#C28E54]/10 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#C28E54]">
                      Guided Tour · Step {guidedIndex + 1} of {specimen.hotspots.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMode("free")}
                      className="font-mono text-[0.62rem] uppercase underline"
                    >
                      End Tour
                    </button>
                  </div>
                  <p className="mt-2 font-serif text-xl">{activeHotspot?.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#D2D6DC]">
                    {activeHotspot?.structure}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => stepGuided(-1)}
                      className="border border-white/25 px-3 py-1 font-mono text-[0.62rem] uppercase"
                    >
                      ← Previous
                    </button>
                    <button
                      type="button"
                      onClick={() => stepGuided(1)}
                      className="bg-[#C28E54] px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase text-[#090A0C]"
                    >
                      Next Component →
                    </button>
                  </div>
                </div>
              )}

              {/* Learning Mode Quiz */}
              {mode === "quiz" && (
                <div className="mt-5 border border-white/15 bg-[#090A0C] p-5">
                  <span className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#C28E54]">
                    Learning Check
                  </span>
                  <p className="mt-2 font-serif text-xl leading-snug">{specimen.quiz.question}</p>
                  <div className="mt-3 space-y-2">
                    {specimen.quiz.options.map((opt, idx) => {
                      const chosen = quizAnswer === idx;
                      const correct = idx === specimen.quiz.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setQuizAnswer(idx)}
                          className={`block w-full border px-3 py-2 text-left text-xs transition-colors ${
                            quizAnswer === null
                              ? "border-white/15 hover:border-[#C28E54]"
                              : correct
                              ? "border-ok bg-ok/15 text-[#F2EFE9]"
                              : chosen
                              ? "border-danger bg-danger/15 text-[#F2EFE9]"
                              : "border-white/10 opacity-50"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizAnswer !== null && (
                    <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#D2D6DC]">
                      {specimen.quiz.explanation}
                    </p>
                  )}
                </div>
              )}

              {/* Compare Mode */}
              {mode === "compare" && specimen.comparison && (
                <div className="mt-5 border border-white/15 bg-[#090A0C] p-4">
                  <span className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#C28E54]">
                    Comparative Biology
                  </span>
                  <h3 className="mt-1 font-serif text-xl">{specimen.comparison.title}</h3>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/15 font-mono text-[0.62rem] uppercase text-[#9EA3AB]">
                          <th className="py-2 pr-2">Feature</th>
                          <th className="py-2 pr-2">{specimen.comparison.leftLabel}</th>
                          <th className="py-2">{specimen.comparison.rightLabel}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-[#D2D6DC]">
                        {specimen.comparison.rows.map((r) => (
                          <tr key={r.feature}>
                            <td className="py-2 pr-2 font-medium text-[#F2EFE9]">{r.feature}</td>
                            <td className="py-2 pr-2">{r.left}</td>
                            <td className="py-2">{r.right}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Structural Component Selector */}
              <section className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#9EA3AB]">
                  B · Interactive Structural Components
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {specimen.hotspots.map((h, i) => {
                    const active = activeHotspot?.id === h.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setSelectedHotspotId(h.id)}
                        className={`border px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-wider transition-colors ${
                          active
                            ? "border-[#C28E54] bg-[#C28E54] text-[#090A0C] font-semibold"
                            : "border-white/15 text-[#D2D6DC] hover:border-white/40"
                        }`}
                      >
                        0{i + 1} {h.name}
                      </button>
                    );
                  })}
                </div>

                {activeHotspot && (
                  <div className="mt-4 space-y-2.5 border-l-2 border-[#C28E54] pl-4 text-xs leading-relaxed text-[#D2D6DC]">
                    <div className="font-serif text-lg text-[#F2EFE9]">{activeHotspot.name}</div>
                    <p><strong className="text-[#F2EFE9]">Structure:</strong> {activeHotspot.structure}</p>
                    <p><strong className="text-[#F2EFE9]">Function:</strong> {activeHotspot.function}</p>
                    <p><strong className="text-[#F2EFE9]">Significance:</strong> {activeHotspot.significance}</p>
                  </div>
                )}
              </section>

              {/* Overview, Function & Significance */}
              <section className="mt-6 space-y-4 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#B8BDC5]">
                <div>
                  <h3 className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#9EA3AB]">
                    A · Overview
                  </h3>
                  <p className="mt-1.5">{specimen.overview}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#9EA3AB]">
                    C · Function
                  </h3>
                  <p className="mt-1.5">{specimen.functionSummary}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#9EA3AB]">
                    D · Biological Significance
                  </h3>
                  <p className="mt-1.5">{specimen.significanceSummary}</p>
                </div>
              </section>

              {/* Related Concepts & Further Exploration */}
              <section className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#9EA3AB]">
                  E · Related Concepts &amp; Further Exploration
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {specimen.relatedConcepts.map((c) => (
                    <span
                      key={c}
                      className="border border-white/15 px-2 py-0.5 font-mono text-[0.62rem] text-[#D2D6DC]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {specimen.furtherReadingTags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/articles?tag=${encodeURIComponent(tag)}`}
                      onClick={() => setExpanded(false)}
                      className="inline-flex items-center gap-1 font-mono text-[0.66rem] uppercase tracking-wider text-[#C28E54] underline underline-offset-4 hover:opacity-80"
                    >
                      Articles: {tag} <ArrowUpRight size={12} />
                    </Link>
                  ))}
                  <Link
                    href="/podcast"
                    onClick={() => setExpanded(false)}
                    className="inline-flex items-center gap-1 font-mono text-[0.66rem] uppercase tracking-wider text-[#F2EFE9] underline underline-offset-4 hover:opacity-80"
                  >
                    Podcast Archive <ArrowUpRight size={12} />
                  </Link>
                </div>
              </section>

              {/* Scientific Accuracy / Simplification Disclosure */}
              <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[0.62rem] leading-relaxed text-[#8C929B]">
                MODEL NOTE: {specimen.modelAccuracyNote}
              </p>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
