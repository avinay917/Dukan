"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Heart,
  Home,
  LayoutDashboard,
  Package,
  ShoppingBag,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/catalog";

const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/wishlist", label: "Saved", icon: Heart },
  { href: "/orders", label: "Orders", icon: Package },
  { href: "/admin", label: "Seller", icon: LayoutDashboard },
  { href: "/account", label: "Profile", icon: User },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, cartTotal, setCartOpen, wishlist } = useStore();

  const hideFloatingCart =
    pathname === "/checkout" || pathname.startsWith("/admin");

  return (
    <div className="shrink-0 z-30 bg-transparent">
      {/* Floating View Cart Bar */}
      <AnimatePresence>
        {cartCount > 0 && !hideFloatingCart && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="px-3 pb-2"
          >
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex w-full items-center justify-between rounded-2xl bg-[#E85D22] px-4 py-2.5 text-white shadow-lg cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[11px] font-bold">
                    {cartCount} {cartCount === 1 ? "item" : "items"}
                  </p>
                  <p className="font-mono text-sm font-extrabold">
                    {formatINR(cartTotal)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold">
                <span>View Cart</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Native Bottom Tab Bar */}
      <nav className="flex items-center justify-around border-t border-[#EAE5DD] bg-white/95 px-1.5 py-1.5 backdrop-blur-md">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[10px] font-bold transition-colors ${
                active ? "text-[#E85D22]" : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="bottom-tab-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#E85D22]/10 -z-10"
                />
              )}
              <Icon className="h-[19px] w-[19px]" />
              <span>{tab.label}</span>
              {tab.href === "/wishlist" && wishlist.length > 0 && (
                <span className="absolute right-2.5 top-1 h-1.5 w-1.5 rounded-full bg-[#E85D22]" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function ToastBanner() {
  const { toastMessage } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.95 }}
          className="absolute top-24 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-900/95 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-xs"
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
