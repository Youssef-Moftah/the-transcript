"use client";
import Link from "next/link";
import { useFormState } from "react-dom";
import { useState } from "react";
import { signIn, signUp } from "@/app/actions/auth";
import BrandLogo from "@/components/BrandLogo";

export default function Login({ searchParams }: { searchParams: { next?: string } }) {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [state, action] = useFormState(mode === "in" ? signIn : signUp, null as { error?: string; info?: string } | null);
  const field = "w-full border-b border-slate3 bg-transparent py-3 text-base outline-none focus:border-gold placeholder:text-slate5";

  return (
    <div id="login-split" className="grid min-h-screen md:-ml-64 md:w-[calc(100%+16rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="surface-dark bg-[#090A0C] px-6 py-10 text-[#F2EFE9] md:flex md:flex-col md:justify-between md:px-14 md:py-16">
        <Link href="/" aria-label="THE TRANSCRIPT">
          <BrandLogo variant="primary" polarity="light" size="sm" />
        </Link>
        <div className="my-10 md:my-0">
          <h1 className="max-w-md font-serif text-4xl leading-[1.06] tracking-tight md:text-5xl">
            Biotech research, told by the students running the experiments.
          </h1>
          <div className="mt-6 h-px w-16 bg-gold" />
          <p className="mt-6 max-w-sm text-base text-[#9EA3AB]">
            Articles, lab notes, and podcast conversations from Ain Shams&apos;s biotechnology community.
          </p>
        </div>
        <Link href="/" className="hidden font-mono text-xs uppercase tracking-[0.16em] text-[#9EA3AB] underline underline-offset-4 hover:text-[#F2EFE9] md:inline-block">
          ← Back to the journal
        </Link>
      </div>

      <div className="flex items-center px-6 py-14 md:px-14">
        <div className="w-full max-w-md">
          <div className="mb-10 flex gap-6 font-serif text-3xl tracking-tight md:text-4xl">
            <button type="button" onClick={() => setMode("in")} className={mode === "in" ? "text-slate9" : "text-slate5"}>Sign in</button>
            <button type="button" onClick={() => setMode("up")} className={mode === "up" ? "text-slate9" : "text-slate5"}>Join</button>
          </div>
          <form action={action} className="space-y-6">
            <input type="hidden" name="next" value={searchParams?.next ?? "/"} />
            {mode === "up" && <input name="full_name" placeholder="Full name" className={field} required />}
            <input name="email" type="email" placeholder="Email" className={field} required />
            <input name="password" type="password" placeholder="Password" minLength={6} className={field} required />
            {state?.error && <p role="alert" className="font-semibold text-danger">{state.error}</p>}
            {state?.info && <p role="status" className="font-semibold text-ok">{state.info}</p>}
            <button className="w-full bg-slate9 px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-gold hover:text-night">
              {mode === "in" ? "Sign in" : "Create account"}
            </button>
          </form>
          <button onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-6 text-left text-sm text-slate7 underline underline-offset-4">
            {mode === "in" ? "No account? Join" : "Have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}
