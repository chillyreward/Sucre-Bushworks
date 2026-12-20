"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useState, useEffect } from "react";
import { useInquiry } from "@/lib/context/InquiryContext";

export function Navbar() {
  const [isImageError, setIsImageError] = useState(false);
  const { totalItems } = useInquiry();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const links = [
    { href: "/shop", label: "Shop gear" },
    { href: "/campsites", label: "Campsites" },
    { href: "/trips", label: "Guided trips" },
    { href: "/blog", label: "Journal" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-3 z-50 h-[76px] w-full px-3 md:px-6">
      <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-4 rounded-full border border-black/5 bg-surface-light/90 pl-3 pr-3 shadow-[0_10px_40px_-16px_rgba(11,26,18,0.45)] backdrop-blur-xl md:pl-4">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Sucre Bushworks home">
          {!isImageError ? (
            <Image
              src="/images/sucre-bushworks-logo.png"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
              onError={() => setIsImageError(true)}
              priority
            />
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-jungle-green font-serif text-lg text-campfire-gold">SB</div>
          )}
          <span className="hidden whitespace-nowrap font-serif text-xl text-forest-black sm:block">Sucre Bushworks</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-text-dark/80 transition-colors hover:bg-jungle-green/8 hover:text-jungle-green"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/cart"
            aria-label="Inquiry basket"
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-text-dark transition-colors hover:bg-jungle-green/8"
          >
            <ShoppingCart className="h-5 w-5" />
            {mounted && totalItems > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-campfire-gold px-1 text-[10px] font-bold text-forest-black">
                {totalItems}
              </span>
            )}
          </Link>
          <div className="hidden md:block">
            <WhatsAppButton
              text="Plan on WhatsApp"
              message="Hello Sucre Bushworks, I would like help planning a camping trip."
              variant="primary"
              className="h-11 px-5 text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
