"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface HeroSearchProps {
  regions: string[];
}

type Mode = "campsites" | "trips" | "gear";

const labelCls = "block text-[11px] font-semibold uppercase tracking-[0.16em] text-surface-light/60";
const fieldCls =
  "mt-1 w-full bg-transparent text-base font-semibold text-surface-light focus:outline-none appearance-none cursor-pointer";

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
      className="mx-auto grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-white/15 bg-forest-black/55 backdrop-blur-xl md:grid-cols-[1fr_1fr_auto] md:rounded-full"
    >
      <label className="px-7 py-4 md:border-r md:border-white/10">
        <span className={labelCls}>I want</span>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as Mode)}
          className={fieldCls}
        >
          <option value="campsites" className="text-text-dark">A campsite</option>
          <option value="trips" className="text-text-dark">A guided trip</option>
          <option value="gear" className="text-text-dark">Camping gear</option>
        </select>
      </label>

      <label className={`px-7 py-4 ${mode !== "campsites" ? "opacity-40" : ""}`}>
        <span className={labelCls}>Where</span>
        <select
          value={region}
          disabled={mode !== "campsites"}
          onChange={(e) => setRegion(e.target.value)}
          className={fieldCls}
        >
          <option value="" className="text-text-dark">Anywhere in Kenya</option>
          {regions.map((r) => (
            <option key={r} value={r} className="text-text-dark">
              {r}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="m-2 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-campfire-gold px-9 text-base font-bold text-forest-black transition-colors hover:bg-warm-gold focus:outline-none focus:ring-2 focus:ring-campfire-gold focus:ring-offset-2 focus:ring-offset-forest-black"
      >
        <Search className="h-5 w-5" aria-hidden="true" />
        Search
      </button>
    </form>
  );
}
