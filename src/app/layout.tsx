import React from "react";
import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { assetUrl } from "@/lib/catalog";
import { AppGate } from "@/components/AppGate";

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
  title: "Dukan — Everyday Mobile Store",
  description:
    "Shop curated electronics, fashion, artisan homeware, groceries, and footwear on Dukan with fast delivery.",
  manifest: assetUrl("/manifest.webmanifest"),
  icons: {
    icon: assetUrl("/icon-512.jpg"),
    apple: assetUrl("/icon-512.jpg"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#E85D22",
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
      <body className="min-h-dvh bg-[#FAF8F5] text-zinc-900 flex justify-center">
        <StoreProvider>
          <div className="relative flex h-dvh w-full max-w-[460px] flex-col bg-[#FAF8F5] overflow-hidden sm:border-x sm:border-[#EAE5DD]">
            <AppGate>{children}</AppGate>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
