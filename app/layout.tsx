import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "./globals.css";
import { InquiryProvider } from "@/lib/context/InquiryContext";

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
      <body className={`antialiased min-h-screen flex flex-col pb-16 md:pb-0`}>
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
