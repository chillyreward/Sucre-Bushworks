"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useState, useEffect } from "react";
import { useInquiry } from "@/lib/context/InquiryContext";
import { cn } from "@/lib/utils";

const links = [
  { href: "/shop", label: "Gear" },
  { href: "/campsites", label: "Campsites" },
  { href: "/trips", label: "Guided trips" },
  { href: "/blog", label: "Journal" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const { totalItems } = useInquiry();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-surface-light/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Sucre Bushworks home">
          <Image src="/images/sucre-badge.png" alt="" width={48} height={48} className="h-12 w-12 object-contain" priority />
          <span className="font-serif text-xl leading-none text-forest-black md:text-2xl">Sucre Bushworks</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-[15px] font-semibold transition-colors hover:bg-jungle-green/10 xl:px-4",
                  active ? "text-jungle-green underline decoration-campfire-gold decoration-2 underline-offset-[10px]" : "text-text-dark/85"
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/cart" aria-label="Inquiry basket" className="relative flex h-11 w-11 items-center justify-center rounded-full text-text-dark transition-colors hover:bg-jungle-green/10">
            <ShoppingCart className="h-5 w-5" />
            {mounted && totalItems > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-campfire-gold px-1 text-[11px] font-bold text-forest-black">
                {totalItems}
              </span>
            )}
          </Link>
          <div className="hidden md:block">
            <WhatsAppButton text="Plan on WhatsApp" message="Hello Sucre Bushworks, I would like help planning a camping trip." variant="primary" className="h-11 px-5 text-[15px]" />
          </div>
        </div>
      </div>
    </header>
  );
}
