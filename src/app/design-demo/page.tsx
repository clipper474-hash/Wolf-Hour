"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Home,
  Timer,
  GraduationCap,
  Music,
  ListTodo,
  Play,
  Pause,
  Check,
  Maximize2,
} from "lucide-react";

type Tab = "home" | "focus" | "aspirant" | "sounds" | "tasks";
type BgMode = "aurora" | "sakura" | "tokyo" | "ghibli";

const DOCK_ITEMS: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "focus", label: "Focus", icon: Timer },
  { id: "aspirant", label: "Aspirant", icon: GraduationCap },
  { id: "sounds", label: "Sounds", icon: Music },
  { id: "tasks", label: "Tasks", icon: ListTodo },
];

export default function DesignDemoPage() {
  const [active, setActive] = useState<Tab>("home");
  const [bg, setBg] = useState<BgMode>("aurora");
  const [running, setRunning] = useState(true);
  const [tasks, setTasks] = useState([
    { id: 1, text: "Polity — Laxmikanth Ch. 12–14", done: true },
    { id: 2, text: "CSAT Mock Paper 04 (Timed)", done: false },
    { id: 3, text: "Revise Modern History notes", done: false },
  ]);

  const toggleTask = (id: number) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <div className="relative flex h-dvh flex-col items-center justify-center overflow-hidden bg-[#000000] text-white selection:bg-[#d71921]/30">
      {/* Live Aesthetic & Anime Themes */}
      {bg === "aurora" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(85% 55% at 50% 15%, rgba(99,102,241,0.22) 0%, rgba(16,185,129,0.12) 40%, transparent 75%), radial-gradient(60% 45% at 80% 85%, rgba(56,189,248,0.12) 0%, transparent 70%)",
          }}
        />
      )}
      {bg === "sakura" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(85% 55% at 50% 12%, rgba(244,114,182,0.22) 0%, rgba(139,92,246,0.14) 45%, transparent 78%), radial-gradient(60% 45% at 20% 85%, rgba(251,146,60,0.1) 0%, transparent 70%)",
          }}
        />
      )}
      {bg === "tokyo" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(80% 50% at 25% 15%, rgba(215,25,33,0.22) 0%, transparent 65%), radial-gradient(75% 50% at 80% 80%, rgba(34,211,238,0.16) 0%, transparent 70%)",
          }}
        />
      )}
      {bg === "ghibli" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(85% 55% at 50% 15%, rgba(245,185,66,0.18) 0%, rgba(52,211,153,0.12) 45%, transparent 78%)",
          }}
        />
      )}

      {/* Top minimal bar */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5">
        <span className="text-[13px] font-medium tracking-[0.06em] text-white/75">
          Wolfhour
        </span>
        <div className="flex items-center gap-2 text-[12px] text-white/60">
          {(["aurora", "sakura", "tokyo", "ghibli"] as BgMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setBg(m)}
              className={`rounded-full border px-3 py-1 capitalize transition-colors ${
                bg === m
                  ? "border-white/30 bg-white/10 text-white"
                  : "border-white/10 bg-white/[0.02] hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </header>

      {/* Main Stage */}
      <main className="relative z-10 w-full max-w-4xl px-6">
        <AnimatePresence mode="wait">
          {active === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              <p className="text-[13px] text-white/45">
                “Discipline is choosing between what you want now and what you want most.”
              </p>
              <h1 className="mt-3 text-[20px] font-normal text-white/75">
                Good evening, Aspirant.
              </h1>
              <div
                className="mt-4 text-[84px] font-bold leading-none tracking-tight text-white tabular-nums sm:text-[108px]"
                style={{ fontFamily: "var(--font-doto), monospace" }}
              >
                20:15
              </div>
            </motion.div>
          )}

          {active === "aspirant" && (
            <motion.div
              key="aspirant"
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-4 md:grid-cols-12"
            >
            {/* Left: Active Subject Timer */}
            <section className="flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#0a0a0a] p-6 md:col-span-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#d71921]" />
                  <span className="text-[13px] font-medium text-white/75">
                    General Studies II · Polity
                  </span>
                </div>
                <button
                  aria-label="Fullscreen"
                  className="rounded-lg p-1.5 text-white/40 transition-colors hover:bg-white/[0.05] hover:text-white/80"
                >
                  <Maximize2 size={15} />
                </button>
              </div>

              <div className="my-8">
                <div
                  className="text-[56px] font-bold leading-none tracking-tight text-white tabular-nums sm:text-[64px]"
                  style={{ fontFamily: "var(--font-doto), monospace" }}
                >
                  01:24:18
                </div>
                <p className="mt-2 text-[13px] text-white/45">
                  Daily target: 3h 00m · 47% complete
                </p>
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <div className="h-full w-[47%] rounded-full bg-[#d71921]" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-[13px] font-medium text-[#0c0d10] transition-colors hover:bg-white/90"
                >
                  {running ? <Pause size={14} /> : <Play size={14} />}
                  {running ? "Pause session" : "Resume session"}
                </button>
                <span className="text-[12px] text-white/35">Space to pause</span>
              </div>
            </section>

            {/* Right: Today's Tasks + Quick Stats */}
            <section className="flex flex-col gap-4 md:col-span-5">
              <div className="rounded-2xl border border-white/[0.1] bg-[#0a0a0a] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[13px] font-medium text-white/75">
                    Today&apos;s focus
                  </span>
                  <span className="font-mono text-[12px] text-white/40 tabular-nums">
                    {tasks.filter((t) => t.done).length}/{tasks.length}
                  </span>
                </div>
                <ul className="space-y-2">
                  {tasks.map((t) => (
                    <li key={t.id}>
                      <button
                        onClick={() => toggleTask(t.id)}
                        className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors hover:bg-white/[0.04]"
                      >
                        <span
                          className={`grid size-4 shrink-0 place-items-center rounded border ${
                            t.done
                              ? "border-[#d71921] bg-[#d71921] text-white"
                              : "border-white/25"
                          }`}
                        >
                          {t.done && <Check size={11} strokeWidth={2.5} />}
                        </span>
                        <span className={t.done ? "text-white/35 line-through" : "text-white/85"}>
                          {t.text}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/[0.1] bg-[#0a0a0a] px-5 py-4">
                <div>
                  <p className="text-[12px] text-white/45">Today total</p>
                  <p className="mt-0.5 font-mono text-[20px] font-medium text-white tabular-nums">
                    4h 12m
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[12px] text-white/45">Streak</p>
                  <p className="mt-0.5 font-mono text-[20px] font-medium text-[#d71921] tabular-nums">
                    12 days
                  </p>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {active !== "home" && active !== "aspirant" && (
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-md rounded-2xl border border-white/[0.08] bg-[#12141a] p-6 text-center"
          >
            <p className="text-[14px] font-medium text-white/85 capitalize">{active} panel</p>
            <p className="mt-1 text-[13px] text-white/45">
              Same calm #12141a surface, 1px hairline border, and warm amber accent.
            </p>
          </motion.div>
        )}
        </AnimatePresence>
      </main>

      {/* Redesigned Liquid Glass Dock with Expanding Active Droplet */}
      <nav
        aria-label="Design demo dock"
        className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/[0.22] p-1.5 backdrop-blur-xl backdrop-saturate-180"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.07) 100%)",
          boxShadow:
            "0 16px 40px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.38), inset 0 -1px 1px rgba(255,255,255,0.12)",
        }}
      >
        <div className="flex w-[360px] items-center justify-between gap-1 sm:w-[400px]">
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                aria-label={item.label}
                className={`relative flex items-center rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                  isActive ? "text-white" : "text-white/60 hover:text-white/95"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="demo-dock-pill"
                    transition={{ type: "spring", stiffness: 200, damping: 26, mass: 0.9 }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(120% 100% at 50% 0%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 65%, rgba(255,255,255,0.10) 100%)",
                      boxShadow:
                        "inset 0 0 12px rgba(255,255,255,0.18), 0 4px 16px rgba(0,0,0,0.18)",
                    }}
                  />
                )}
                <Icon size={16} className="relative z-10 shrink-0" />
                <motion.span
                  initial={false}
                  animate={{
                    maxWidth: isActive ? 84 : 0,
                    opacity: isActive ? 1 : 0,
                    marginLeft: isActive ? 7 : 0,
                  }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 overflow-hidden whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
