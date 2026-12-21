"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Heart,
  MapPin,
  Package,
  Search,
  ShoppingBag,
  Store,
  LayoutDashboard,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Navbar() {
  const {
    searchQuery,
    setSearchQuery,
    cartCount,
    wishlist,
    pincode,
    setPincode,
    setCartOpen,
    user,
    notifications,
    unreadNotifications,
    markAllNotificationsRead,
  } = useStore();
  const [editingPin, setEditingPin] = useState(false);
  const [pinDraft, setPinDraft] = useState(pincode);
  const [notifOpen, setNotifOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (pathname !== "/") {
      router.push("/");
    }
  };

  const savePincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pinDraft.trim())) {
      setPincode(pinDraft.trim());
    }
    setEditingPin(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE5DD] bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand + Location */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            id="nav-brand-logo"
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85D22] text-white shadow-sm transition-transform group-hover:scale-105">
              <Store className="h-5 w-5" />
            </span>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-zinc-900 leading-none">
                Dukan
              </span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-500">
                Everyday Store
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center">
            {editingPin ? (
              <form onSubmit={savePincode} className="flex items-center gap-1.5">
                <input
                  type="text"
                  maxLength={6}
                  value={pinDraft}
                  onChange={(e) => setPinDraft(e.target.value)}
                  className="w-24 rounded-lg border border-zinc-300 bg-white px-2.5 py-1 text-xs font-mono focus:border-[#E85D22] focus:outline-none"
                  placeholder="560038"
                  autoFocus
                />
                <button
                  type="submit"
                  className="rounded-lg bg-zinc-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-zinc-800"
                >
                  Save
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPinDraft(pincode);
                  setEditingPin(true);
                }}
                className="flex items-center gap-1.5 rounded-full border border-[#EAE5DD] bg-white px-3 py-1.5 text-xs text-zinc-600 hover:border-zinc-300 transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-[#E85D22]" />
                <span>Deliver to</span>
                <span className="font-mono font-semibold text-zinc-900">
                  {pincode}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            id="global-search-input"
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search headphones, bags, honey, sneakers..."
            className="w-full rounded-xl border border-[#EAE5DD] bg-white py-2 pl-10 pr-8 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#E85D22] focus:outline-none focus:ring-2 focus:ring-[#E85D22]/15 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Desktop Nav Actions */}
        <nav className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/orders"
            id="nav-orders-link"
            className={`hidden sm:flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/orders"
                ? "bg-zinc-900 text-white"
                : "text-zinc-700 hover:bg-white"
            }`}
          >
            <Package className="h-4 w-4" />
            <span>Orders</span>
          </Link>

          <Link
            href="/wishlist"
            id="nav-wishlist-link"
            className={`relative hidden lg:flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/wishlist"
                ? "bg-zinc-900 text-white"
                : "text-zinc-700 hover:bg-white"
            }`}
          >
            <Heart className="h-4 w-4" />
            <span>Wishlist</span>
            {wishlist.length > 0 && (
              <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E85D22] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            href="/admin"
            id="nav-admin-link"
            className={`hidden md:flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/admin"
                ? "bg-zinc-900 text-white"
                : "text-zinc-700 hover:bg-white"
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Seller</span>
          </Link>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((o) => !o);
                markAllNotificationsRead();
              }}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#EAE5DD] bg-white text-zinc-700 hover:border-zinc-300 cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E85D22] px-1 text-[10px] font-bold text-white">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#EAE5DD] bg-white p-3 shadow-xl z-50">
                <div className="flex items-center justify-between border-b border-[#EAE5DD] pb-2 mb-2">
                  <span className="text-xs font-bold text-zinc-900">
                    Notifications
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-zinc-400 hover:text-zinc-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto space-y-2">
                  {notifications.slice(0, 6).map((n) => (
                    <div
                      key={n.id}
                      className="rounded-xl bg-[#FAF8F5] p-2.5 text-xs"
                    >
                      <p className="font-semibold text-zinc-900">{n.title}</p>
                      <p className="mt-0.5 text-zinc-600">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/account"
            id="nav-account-link"
            className={`hidden sm:flex items-center gap-1.5 rounded-xl border border-[#EAE5DD] bg-white px-3 py-2 text-xs font-semibold transition-colors ${
              pathname === "/account"
                ? "border-zinc-900 text-zinc-900"
                : "text-zinc-700 hover:border-zinc-300"
            }`}
          >
            <User className="h-3.5 w-3.5 text-[#E85D22]" />
            <span>{user ? user.name.split(" ")[0] : "Sign In"}</span>
          </Link>

          <button
            id="nav-cart-button"
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 rounded-xl bg-zinc-900 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E85D22] px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
