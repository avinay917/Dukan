import React, { Suspense } from "react";
import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { assetUrl } from "@/lib/catalog";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { MobileBottomNav, ToastBanner } from "@/components/MobileBottomNav";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dukan — Modern Everyday E-Commerce Store",
  description:
    "Shop curated electronics, fashion, artisan homeware, groceries, and footwear on Dukan with fast delivery and seamless checkout.",
  manifest: assetUrl("/manifest.webmanifest"),
  icons: {
    icon: assetUrl("/icon-512.jpg"),
    apple: assetUrl("/icon-512.jpg"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-zinc-900 pb-16 sm:pb-0">
        <StoreProvider>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <footer className="mt-16 border-t border-[#EAE5DD] bg-white py-10">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="text-base font-bold text-zinc-900">Dukan</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Curated everyday essentials · Electronics, Fashion, Home &
                  Pantry
                </p>
              </div>
              <p className="text-xs text-zinc-400">
                Use code <span className="font-mono font-semibold text-zinc-700">DUKAN10</span> for 10% off above ₹1,000
              </p>
            </div>
          </footer>
          <Suspense fallback={null}>
            <MobileBottomNav />
          </Suspense>
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
