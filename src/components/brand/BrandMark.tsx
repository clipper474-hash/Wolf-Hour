"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useUIStore } from "@/lib/ui-store";

/** Subtle official wordmark, top-left — shown across the app (incl. Aspirant
 *  Mode). Hidden on `/` (which has its own navbar) and while fullscreen timer is up. */
export function BrandMark() {
  const pathname = usePathname();
  const timerFullscreen = useUIStore((s) => s.timerFullscreen);

  if (timerFullscreen || pathname === "/") return null;

  return (
    <div
      className="af-brand-in pointer-events-none fixed left-5 top-4 z-20 flex select-none items-center gap-2"
    >
      <Image
        src="/brand/logo-white.png"
        alt="Wolfhour"
        width={388}
        height={420}
        sizes="28px"
        className="h-7 w-auto opacity-100 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]"
      />
      <span className="text-[13px] font-semibold tracking-[0.14em] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
        WOLFHOUR
      </span>
    </div>
  );
}
