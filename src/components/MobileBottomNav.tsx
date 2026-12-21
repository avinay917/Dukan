"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, LayoutDashboard, Package, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, setCartOpen } = useStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-[#EAE5DD] bg-white/95 py-2 backdrop-blur-md sm:hidden">
      <Link
        href="/"
        className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium ${
          pathname === "/" ? "text-[#E85D22]" : "text-zinc-500"
        }`}
      >
        <Home className="h-5 w-5" />
        <span>Home</span>
      </Link>
      <Link
        href="/wishlist"
        className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium ${
          pathname === "/wishlist" ? "text-[#E85D22]" : "text-zinc-500"
        }`}
      >
        <Heart className="h-5 w-5" />
        <span>Wishlist</span>
      </Link>
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="relative flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium text-zinc-500"
      >
        <ShoppingBag className="h-5 w-5" />
        <span>Cart</span>
        {cartCount > 0 && (
          <span className="absolute right-1.5 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E85D22] px-1 text-[10px] font-bold text-white">
            {cartCount}
          </span>
        )}
      </button>
      <Link
        href="/orders"
        className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium ${
          pathname === "/orders" ? "text-[#E85D22]" : "text-zinc-500"
        }`}
      >
        <Package className="h-5 w-5" />
        <span>Orders</span>
      </Link>
      <Link
        href="/admin"
        className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium ${
          pathname === "/admin" ? "text-[#E85D22]" : "text-zinc-500"
        }`}
      >
        <LayoutDashboard className="h-5 w-5" />
        <span>Seller</span>
      </Link>
    </nav>
  );
}

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-xl">
      {toastMessage}
    </div>
  );
}
