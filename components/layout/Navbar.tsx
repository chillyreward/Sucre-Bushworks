"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Menu } from "lucide-react";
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

  return (
    <header className="sticky top-4 z-50 w-full px-4 mb-4 h-20">
      <div className="max-w-6xl mx-auto bg-forest-black/80 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.35)] rounded-full h-20 flex items-center justify-between px-8 transition-all">
        
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-4 shrink-0">
          {!isImageError ? (
            <Image
              src="/images/sucre-bushworks-logo.png"
              alt="Sucre Bushworks Logo"
              width={64}
              height={64}
              className="h-14 w-14 md:h-16 md:w-16 object-contain"
              onError={() => setIsImageError(true)}
              priority
            />
          ) : (
            <div className="w-14 h-14 bg-jungle-green rounded-full flex items-center justify-center text-campfire-gold font-serif text-xl">
              SB
            </div>
          )}
          <span className="font-serif text-3xl text-surface-light hidden sm:block whitespace-nowrap">
            Sucre Bushworks
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center justify-center gap-8 flex-1">
          <Link href="/" className="text-surface-light/80 hover:text-campfire-gold text-sm font-semibold uppercase tracking-wider transition-colors">Home</Link>
          <Link href="/shop" className="text-surface-light/80 hover:text-campfire-gold text-sm font-semibold uppercase tracking-wider transition-colors">Shop Gear</Link>
          <Link href="/campsites" className="text-surface-light/80 hover:text-campfire-gold text-sm font-semibold uppercase tracking-wider transition-colors">Campsites</Link>
          <Link href="/trips" className="text-surface-light/80 hover:text-campfire-gold text-sm font-semibold uppercase tracking-wider transition-colors">Guided Trips</Link>
          <Link href="/about" className="text-surface-light/80 hover:text-campfire-gold text-sm font-semibold uppercase tracking-wider transition-colors">About</Link>
          <Link href="/contact" className="text-surface-light/80 hover:text-campfire-gold text-sm font-semibold uppercase tracking-wider transition-colors">Contact</Link>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-5 shrink-0">
          <Link href="/cart" className="text-surface-light hover:text-campfire-gold relative p-1 transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-campfire-gold text-forest-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {totalItems}
              </span>
            )}
          </Link>
          
          <div className="hidden md:block">
            <WhatsAppButton 
              text="Plan on WhatsApp" 
              message="Hello Sucre Bushworks, I would like help planning a camping trip."
              variant="primary" 
              className="rounded-full px-5"
            />
          </div>

          <button className="lg:hidden text-surface-light p-1" aria-label="Open menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>

      </div>
    </header>
  );
}
