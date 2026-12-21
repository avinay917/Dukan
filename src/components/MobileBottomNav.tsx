"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, cartTotal, setCartOpen, wishlist } = useStore();

  const hideFloatingCart =
    pathname === "/checkout" || pathname.startsWith("/admin");

  return (
    <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[460px] -translate-x-1/2">
      {/* Floating View Cart Bar (Blinkit / Zepto style) */}
      {cartCount > 0 && !hideFloatingCart && (
        <div className="px-3 pb-2">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-[#E85D22] px-4 py-3 text-white shadow-lg active:scale-[0.99] transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <div className="text-left leading-tight">
                <p className="text-xs font-bold">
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
          </button>
        </div>
      )}

      {/* Native Bottom Tab Bar */}
      <nav className="flex items-center justify-around border-t border-[#EAE5DD] bg-white/95 px-2 py-2 backdrop-blur-md">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-semibold transition-colors ${
            pathname === "/"
              ? "text-[#E85D22]"
              : "text-zinc-500 hover:text-zinc-800"
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        <Link
          href="/wishlist"
          className={`relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-semibold transition-colors ${
            pathname === "/wishlist"
              ? "text-[#E85D22]"
              : "text-zinc-500 hover:text-zinc-800"
          }`}
        >
          <Heart className="h-5 w-5" />
          <span>Saved</span>
          {wishlist.length > 0 && (
            <span className="absolute right-2 top-0.5 h-2 w-2 rounded-full bg-[#E85D22]" />
          )}
        </Link>

        <Link
          href="/orders"
          className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-semibold transition-colors ${
            pathname === "/orders"
              ? "text-[#E85D22]"
              : "text-zinc-500 hover:text-zinc-800"
          }`}
        >
          <Package className="h-5 w-5" />
          <span>Orders</span>
        </Link>

        <Link
          href="/admin"
          className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-semibold transition-colors ${
            pathname === "/admin"
              ? "text-[#E85D22]"
              : "text-zinc-500 hover:text-zinc-800"
          }`}
        >
          <LayoutDashboard className="h-5 w-5" />
          <span>Seller</span>
        </Link>

        <Link
          href="/account"
          className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-semibold transition-colors ${
            pathname === "/account"
              ? "text-[#E85D22]"
              : "text-zinc-500 hover:text-zinc-800"
          }`}
        >
          <User className="h-5 w-5" />
          <span>Profile</span>
        </Link>
      </nav>
    </div>
  );
}

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="fixed top-28 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-900/95 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-xs">
      {toastMessage}
    </div>
  );
}
