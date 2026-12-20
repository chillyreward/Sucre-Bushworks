"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface HeroSearchProps {
  regions: string[];
}

type Mode = "campsites" | "trips" | "gear";

const labelCls = "block text-[11px] font-bold uppercase tracking-[0.16em] text-surface-light/55";
const fieldCls =
  "mt-1 w-full cursor-pointer appearance-none bg-transparent text-[15px] font-semibold text-surface-light focus:outline-none";

export function HeroSearch({ regions }: HeroSearchProps) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("campsites");
  const [region, setRegion] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "campsites") {
      router.push(region ? `/campsites?region=${encodeURIComponent(region)}` : "/campsites");
    } else if (mode === "trips") {
      router.push("/trips");
    } else {
      router.push("/shop");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      aria-label="Find your next camping trip"
      className="grid w-full grid-cols-1 overflow-hidden rounded-3xl bg-jungle-green shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] md:grid-cols-[1fr_1fr_200px] md:rounded-2xl"
    >
      <label className="border-b border-white/10 px-6 py-4 md:border-b-0 md:border-r">
        <span className={labelCls}>I&apos;m looking for</span>
        <select value={mode} onChange={(e) => setMode(e.target.value as Mode)} className={fieldCls}>
          <option value="campsites" className="text-text-dark">A campsite</option>
          <option value="trips" className="text-text-dark">A guided trip</option>
          <option value="gear" className="text-text-dark">Camping gear</option>
        </select>
      </label>

      <label className={`border-b border-white/10 px-6 py-4 md:border-b-0 md:border-r ${mode !== "campsites" ? "opacity-40" : ""}`}>
        <span className={labelCls}>Where in Kenya</span>
        <select value={region} disabled={mode !== "campsites"} onChange={(e) => setRegion(e.target.value)} className={fieldCls}>
          <option value="" className="text-text-dark">Anywhere</option>
          {regions.map((r) => (
            <option key={r} value={r} className="text-text-dark">{r}</option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="flex h-16 items-center justify-center bg-campfire-gold text-base font-bold text-forest-black transition-colors hover:bg-warm-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-surface-light md:h-auto"
      >
        Search
      </button>
    </form>
  );
}
