import type { Metadata } from "next";
import { DM_Serif_Display, Manrope, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { InquiryProvider } from "@/lib/context/InquiryContext";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
});

const barlow = Barlow_Condensed({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-barlow",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

export const metadata: Metadata = {
  title: "Sucre Bushworks | Fun in the Wild",
  description: "Shop camping gear, discover campsites in Kenya, and book guided camping trips.",
  icons: {
    icon: "/images/sucre-bushworks-logo.png",
    shortcut: "/images/sucre-bushworks-logo.png",
    apple: "/images/sucre-bushworks-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSerif.variable} ${manrope.variable} ${barlow.variable} antialiased min-h-screen flex flex-col pb-16 md:pb-0`}>
        <InquiryProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
        </InquiryProvider>
      </body>
    </html>
  );
}
