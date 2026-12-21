"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  MapPin,
  Search,
  Store,
  User,
  X,
  Zap,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Navbar() {
  const {
    searchQuery,
    setSearchQuery,
    pincode,
    setPincode,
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
    <header className="sticky top-0 z-40 border-b border-[#EAE5DD] bg-[#FAF8F5]/95 backdrop-blur-md px-4 pt-3 pb-3 space-y-2.5">
      {/* Top App Bar: Brand + Delivery ETA + Actions */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/"
            id="nav-brand-logo"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E85D22] text-white shadow-xs active:scale-95 transition-transform"
          >
            <Store className="h-5 w-5" />
          </Link>

          <div className="min-w-0">
            <div className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#E85D22]">
              <Zap className="h-3 w-3 fill-[#E85D22]" />
              <span>Express Delivery</span>
            </div>

            {editingPin ? (
              <form
                onSubmit={savePincode}
                className="flex items-center gap-1 mt-0.5"
              >
                <input
                  type="text"
                  maxLength={6}
                  value={pinDraft}
                  onChange={(e) => setPinDraft(e.target.value)}
                  className="w-20 rounded-md border border-zinc-300 bg-white px-2 py-0.5 text-xs font-mono focus:border-[#E85D22] focus:outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  className="rounded-md bg-zinc-900 px-2 py-0.5 text-[11px] font-semibold text-white"
                >
                  OK
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPinDraft(pincode);
                  setEditingPin(true);
                }}
                className="flex items-center gap-1 text-xs font-bold text-zinc-900 truncate cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                <span className="truncate">
                  Dukan · <span className="font-mono">{pincode}</span>
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
              </button>
            )}
          </div>
        </div>

        {/* Right Icons: Bell + Profile */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((o) => !o);
                markAllNotificationsRead();
              }}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE5DD] bg-white text-zinc-700 active:scale-95 transition-transform cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E85D22] px-1 text-[10px] font-bold text-white">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#EAE5DD] bg-white p-3 shadow-xl z-50">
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
                <div className="max-h-60 overflow-y-auto space-y-2">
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
            aria-label="Account"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE5DD] bg-white text-zinc-800 active:scale-95 transition-transform"
          >
            {user ? (
              <span className="text-xs font-extrabold text-[#E85D22]">
                {user.name.charAt(0).toUpperCase()}
              </span>
            ) : (
              <User className="h-4 w-4" />
            )}
          </Link>
        </div>
      </div>

      {/* App Search Bar (Home Storefront only) */}
      {pathname === "/" && (
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            id="global-search-input"
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder='Search "headphones", "honey", "sneakers"...'
            className="w-full rounded-2xl border border-[#EAE5DD] bg-white py-2.5 pl-10 pr-9 text-sm text-zinc-900 placeholder:text-zinc-400 shadow-2xs focus:border-[#E85D22] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-zinc-400 hover:text-zinc-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </header>
  );
}
