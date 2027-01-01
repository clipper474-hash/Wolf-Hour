"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { SceneLayer } from "@/components/background/SceneLayer";
import { FAQS } from "@/lib/faqs";

const FEATURES = [
  {
    title: "Live scenes",
    body: "Eleven atmospheric video scenes that breathe behind your clock instead of sitting frozen.",
  },
  {
    title: "Focus & pomodoro",
    body: "25/5/15 focus blocks and an open stopwatch, ending in a soft two-note chime.",
  },
  {
    title: "Aspirant mode",
    body: "Per-subject timers, daily targets, exam countdowns, and trend analytics.",
    href: "/aspirant-mode",
  },
  {
    title: "Ambient sounds",
    body: "22 procedural sounds—rain, café, fireplace, brown noise—mixed live with no loop seams.",
    href: "/study-sounds",
  },
  {
    title: "Quiet tasks",
    body: "A simple daily list one tap away in the dock. No projects, labels, or clutter.",
  },
  {
    title: "Works offline",
    body: "No signup required to start. Runs locally in your browser with optional cloud sync.",
  },
];

export function Landing() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[#0a0b0e] text-[#f4f4f5] transition-colors duration-300 selection:bg-white/20 [[data-theme=light]_&]:bg-[#f7f6f2] [[data-theme=light]_&]:text-[#141413] [[data-theme=light]_&]:selection:bg-black/15">
      {/* Dark-Mode Nocturnal Horizon Glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 [[data-theme=light]_&]:hidden"
        style={{
          background:
            "radial-gradient(90% 45% at 50% -5%, rgba(99,102,241,0.18) 0%, rgba(56,189,248,0.08) 38%, transparent 72%), radial-gradient(60% 40% at 50% 100%, rgba(15,23,42,0.5) 0%, transparent 70%)",
        }}
      />
      {/* Sticky Liquid Glass Navigation */}
      <div className="sticky top-4 z-30 mx-auto max-w-5xl px-6">
        <header
          className="flex items-center justify-between rounded-full border border-white/[0.16] bg-white/[0.06] px-5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.28)] backdrop-blur-xl backdrop-saturate-180 [[data-theme=light]_&]:border-black/[0.1] [[data-theme=light]_&]:bg-white/75 [[data-theme=light]_&]:shadow-[0_12px_32px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)]"
        >
          <Link href="/" className="flex items-center gap-2 text-[15px] font-medium tracking-[0.04em] text-white [[data-theme=light]_&]:text-[#141413]">
            <Image src="/brand/logo-white.png" alt="" width={24} height={26} className="h-6 w-auto [[data-theme=light]_&]:invert" />
            Wolfhour
          </Link>
          <nav className="flex items-center gap-6 text-[13px] text-white/70 [[data-theme=light]_&]:text-black/65">
            <a href="#features" className="hidden transition-colors hover:text-white sm:inline [[data-theme=light]_&]:hover:text-black">
              Features
            </a>
            <a href="#faq" className="hidden transition-colors hover:text-white sm:inline [[data-theme=light]_&]:hover:text-black">
              FAQ
            </a>
            <a
              href="https://github.com/clipper474-hash/Wolf-Hour"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden transition-colors hover:text-white sm:inline [[data-theme=light]_&]:hover:text-black"
            >
              GitHub
            </a>
            <ThemeToggle />
            <Link
              href="/app"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-[#0a0b0e] transition-colors hover:bg-white/90 [[data-theme=light]_&]:bg-[#141413] [[data-theme=light]_&]:text-white [[data-theme=light]_&]:hover:bg-black/85"
            >
              Open app
              <ArrowRight size={13} />
            </Link>
          </nav>
        </header>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-16 pb-14 text-center sm:pt-24">
        <h1 className="mx-auto max-w-2xl text-[38px] font-medium leading-[1.1] tracking-tight text-white sm:text-[56px] [[data-theme=light]_&]:text-[#141413]">
          A calm place to study.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-white/60 sm:text-[17px] [[data-theme=light]_&]:text-black/60">
          Free study timer, per-subject aspirant tracking, ambient soundscapes, and live scenes.
          No signup to start; works offline.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/app"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#0a0b0e] transition-colors hover:bg-white/90 [[data-theme=light]_&]:bg-[#141413] [[data-theme=light]_&]:text-white [[data-theme=light]_&]:hover:bg-black/85"
          >
            Open Wolfhour
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/aspirant-mode"
            className="inline-flex items-center rounded-full border border-white/15 px-5 py-3 text-[14px] font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white [[data-theme=light]_&]:border-black/15 [[data-theme=light]_&]:text-black/75 [[data-theme=light]_&]:hover:border-black/30 [[data-theme=light]_&]:hover:text-black"
          >
            Aspirant mode
          </Link>
        </div>

        {/* Live Scene Product Preview */}
        <div className="relative mt-14 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#111318] [[data-theme=light]_&]:border-black/10 [[data-theme=light]_&]:bg-white">
          <SceneLayer src="/scenes/golden-hour.mp4" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-white">
            <span className="text-[12px] font-medium tracking-[0.12em] text-white/70">
              FOCUS SESSION
            </span>
            <span
              className="mt-2 text-[52px] font-bold leading-none tabular-nums sm:text-[72px]"
              style={{ fontFamily: "var(--font-doto), monospace" }}
            >
              25:00
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-5xl border-t border-white/10 px-6 py-20 [[data-theme=light]_&]:border-black/10">
        <h2 className="text-[24px] font-medium tracking-tight text-white sm:text-[28px] [[data-theme=light]_&]:text-[#141413]">
          Everything you need to focus, nothing you don&apos;t.
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/10 bg-[#111318] p-6 [[data-theme=light]_&]:border-black/10 [[data-theme=light]_&]:bg-white"
            >
              <h3 className="text-[15px] font-medium text-white [[data-theme=light]_&]:text-[#141413]">{f.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/55 [[data-theme=light]_&]:text-black/60">{f.body}</p>
              {f.href && (
                <Link
                  href={f.href}
                  className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-white/80 transition-colors hover:text-white [[data-theme=light]_&]:text-black/75 [[data-theme=light]_&]:hover:text-black"
                >
                  Learn more <ArrowRight size={12} />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl border-t border-white/10 px-6 py-16 [[data-theme=light]_&]:border-black/10">
        <div className="rounded-2xl border border-white/10 bg-[#111318] p-6 [[data-theme=light]_&]:border-black/10 [[data-theme=light]_&]:bg-white">
          <h2 className="text-[20px] font-medium tracking-tight text-white [[data-theme=light]_&]:text-[#141413]">
            Questions, answered
          </h2>
          <div className="mt-4 divide-y divide-white/10 [[data-theme=light]_&]:divide-black/10">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-medium text-white/90 transition-colors hover:text-white [[data-theme=light]_&]:text-black/85 [[data-theme=light]_&]:hover:text-black">
                  <span>{item.q}</span>
                  <span className="text-white/40 transition-transform duration-200 group-open:rotate-45 [[data-theme=light]_&]:text-black/40">
                    +
                  </span>
                </summary>
                <p className="mt-2 pr-6 text-[13px] leading-relaxed text-white/55 [[data-theme=light]_&]:text-black/60">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-8 text-[13px] text-white/45 [[data-theme=light]_&]:border-black/10 [[data-theme=light]_&]:text-black/50">
        <span>Wolfhour</span>
        <div className="flex items-center gap-6">
          <Link href="/about" className="hover:text-white [[data-theme=light]_&]:hover:text-black">
            About
          </Link>
          <Link href="/privacy" className="hover:text-white [[data-theme=light]_&]:hover:text-black">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-white [[data-theme=light]_&]:hover:text-black">
            Terms
          </Link>
        </div>
      </footer>
    </div>
  );
}
