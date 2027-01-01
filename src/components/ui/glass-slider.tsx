"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type GlassSliderProps = {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  ariaLabel?: string;
  className?: string;
};

/** Liquid Glass slider — supports both controlled and uncontrolled usage. */
export function GlassSlider({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  ariaLabel = "Slider",
  className,
}: GlassSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [dragging, setDragging] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  const isControlled = controlledValue !== undefined;
  const current = isControlled ? controlledValue : internal;
  const clamped = Math.min(max, Math.max(min, current));
  const ratio = max === min ? 0 : (clamped - min) / (max - min);
  const pct = Math.round(ratio * 100);

  const commit = (next: number) => {
    const snapped = Math.round((next - min) / step) * step + min;
    const finalVal = Math.min(max, Math.max(min, Number(snapped.toFixed(6))));
    if (!isControlled) setInternal(finalVal);
    onValueChange?.(finalVal);
  };

  const setFromClientX = (clientX: number) => {
    const el = track.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    commit(min + t * (max - min));
  };

  const onDown = (e: React.PointerEvent) => {
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onMove = (e: React.PointerEvent) => {
    if (dragging) setFromClientX(e.clientX);
  };
  const onUp = () => setDragging(false);

  const onKey = (e: React.KeyboardEvent) => {
    const delta = e.shiftKey ? step * 10 : step;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      commit(clamped + delta);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      commit(clamped - delta);
    }
  };

  return (
    <div
      ref={track}
      role="slider"
      aria-label={ariaLabel}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={clamped}
      tabIndex={0}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
      className={cn(
        "relative h-2.5 w-full cursor-pointer touch-none select-none rounded-full outline-none ring-white/40 transition-colors focus-visible:ring-2",
        dragging
          ? "border border-white/25 bg-white/[0.08] backdrop-blur-md"
          : "border border-white/10 bg-white/[0.06]",
        className
      )}
    >
      <div
        className="absolute inset-y-0 left-0 w-full origin-left rounded-full"
        style={{
          background: dragging
            ? "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.2) 100%)"
            : "rgba(255,255,255,0.55)",
          transform: `scaleX(${ratio})`,
          transition: dragging ? "none" : "transform 120ms cubic-bezier(0.22,1,0.36,1)",
          willChange: "transform",
        }}
      />
      <div
        className={cn(
          "absolute top-1/2 h-4 w-4 rounded-full transition-[background-color,box-shadow] duration-150",
          dragging
            ? "border border-white/50 bg-white/30 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_4px_12px_rgba(0,0,0,0.35)]"
            : "border border-white/30 bg-white/85 shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
        )}
        style={{
          left: `${pct}%`,
          transform: `translate(-50%, -50%) scale(${dragging ? 1.25 : 1})`,
          transition: dragging ? "none" : "left 120ms cubic-bezier(0.22,1,0.36,1)",
          willChange: "left, transform",
        }}
      />
    </div>
  );
}
