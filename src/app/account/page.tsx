"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LogOut,
  MapPin,
  Plus,
  Shield,
  Trash2,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function AccountPage() {
  const {
    user,
    loginUser,
    logoutUser,
    resetOnboarding,
    savedAddresses,
    addSavedAddress,
    deleteSavedAddress,
  } = useStore();

  const [name, setName] = useState("Aarav Sharma");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [email, setEmail] = useState("aarav@dukan.in");
  const [role, setRole] = useState<"customer" | "seller">("customer");

  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Work");
  const [addrStreet, setAddrStreet] = useState("");
  const [addrCity, setAddrCity] = useState("Bengaluru");
  const [addrState, setAddrState] = useState("Karnataka");
  const [addrPin, setAddrPin] = useState("560001");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser({
      name: name.trim() || "Dukan Guest",
      phone: phone.trim(),
      email: email.trim(),
      role,
    });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addSavedAddress({
      label: addrLabel.trim() || "Other",
      fullName: user?.name || name,
      phone: user?.phone || phone,
      street: addrStreet.trim(),
      city: addrCity.trim(),
      state: addrState.trim(),
      pincode: addrPin.trim(),
    });
    setAddrStreet("");
    setShowAddrForm(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
          My Account
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Manage your profile, saved delivery addresses, and seller access.
        </p>
      </div>

      {/* Auth / Profile Card */}
      {!user ? (
        <form
          onSubmit={handleLogin}
          className="rounded-2xl border border-[#EAE5DD] bg-white p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <User className="h-5 w-5 text-[#E85D22]" />
            <h2 className="text-base font-bold text-zinc-900">
              Sign in to Dukan
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                Full Name
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                Phone Number (OTP)
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                Email Address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                Account Role
              </label>
              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as "customer" | "seller")
                }
                className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
              >
                <option value="customer">Customer</option>
                <option value="seller">Seller / Admin</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-[#E85D22] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#C94A14] transition-colors cursor-pointer"
          >
            Continue to Dukan
          </button>
        </form>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EAE5DD] bg-white p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E85D22]/10 text-[#E85D22]">
              <User className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-zinc-900">{user.name}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-2.5 py-0.5 text-[11px] font-semibold text-white capitalize">
                  <Shield className="h-3 w-3" />
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-zinc-500">
                {user.phone} · {user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {user.role === "seller" && (
              <Link
                href="/admin"
                className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Open Seller Panel
              </Link>
            )}
            <button
              type="button"
              onClick={resetOnboarding}
              className="rounded-xl border border-[#EAE5DD] px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
            >
              Replay Intro
            </button>
            <button
              type="button"
              onClick={logoutUser}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE5DD] px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Saved Addresses */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900">
            Saved Delivery Addresses
          </h2>
          <button
            type="button"
            onClick={() => setShowAddrForm((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE5DD] bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-300 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Address
          </button>
        </div>

        {showAddrForm && (
          <form
            onSubmit={handleAddAddress}
            className="rounded-2xl border border-[#EAE5DD] bg-white p-5 space-y-3"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="Label (Home, Work, Hostel)"
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
              />
              <input
                required
                type="text"
                maxLength={6}
                placeholder="Pincode (6 digits)"
                value={addrPin}
                onChange={(e) => setAddrPin(e.target.value)}
                className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm font-mono focus:border-[#E85D22] focus:outline-none"
              />
            </div>
            <input
              required
              type="text"
              placeholder="Flat, Building, Street"
              value={addrStreet}
              onChange={(e) => setAddrStreet(e.target.value)}
              className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="City"
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
              />
              <input
                required
                type="text"
                placeholder="State"
                value={addrState}
                onChange={(e) => setAddrState(e.target.value)}
                className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddrForm(false)}
                className="rounded-xl border border-[#EAE5DD] px-4 py-2 text-xs font-semibold text-zinc-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white"
              >
                Save Address
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {savedAddresses.map((addr) => (
            <div
              key={addr.id}
              className="flex items-start justify-between gap-3 rounded-2xl border border-[#EAE5DD] bg-white p-4"
            >
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#E85D22] mt-1 shrink-0" />
                <div className="space-y-0.5 text-xs">
                  <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-semibold text-zinc-800">
                    {addr.label}
                  </span>
                  <p className="font-semibold text-zinc-900 pt-1">
                    {addr.fullName}
                  </p>
                  <p className="text-zinc-600">
                    {addr.street}, {addr.city}, {addr.state} -{" "}
                    <span className="font-mono">{addr.pincode}</span>
                  </p>
                  <p className="text-zinc-500">{addr.phone}</p>
                </div>
              </div>
              {savedAddresses.length > 1 && (
                <button
                  type="button"
                  onClick={() => deleteSavedAddress(addr.id)}
                  aria-label="Delete address"
                  className="text-zinc-400 hover:text-red-600 p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
