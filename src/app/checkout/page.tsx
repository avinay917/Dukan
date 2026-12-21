"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  Smartphone,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl, formatINR } from "@/lib/catalog";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    cartSubtotal,
    cartDiscount,
    cartDeliveryFee,
    cartTotal,
    pincode,
    savedAddresses,
    placeOrder,
  } = useStore();

  const defaultAddr = savedAddresses[0];
  const [fullName, setFullName] = useState(
    defaultAddr?.fullName ?? "Aarav Sharma"
  );
  const [phone, setPhone] = useState(
    defaultAddr?.phone ?? "+91 98765 43210"
  );
  const [street, setStreet] = useState(
    defaultAddr?.street ?? "42 Indiranagar 100ft Road"
  );
  const [city, setCity] = useState(defaultAddr?.city ?? "Bengaluru");
  const [stateName, setStateName] = useState(
    defaultAddr?.state ?? "Karnataka"
  );
  const [pin, setPin] = useState(defaultAddr?.pincode ?? pincode);
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "Card" | "COD">(
    "UPI"
  );

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-zinc-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Add items to your Dukan cart before proceeding to checkout.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E85D22] px-6 py-3 text-sm font-semibold text-white"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder({
      address: {
        fullName,
        phone,
        street,
        city,
        state: stateName,
        pincode: pin,
      },
      paymentMethod,
    });
    router.push(`/orders?new=${order.id}`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Continue Shopping
      </Link>

      <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-8 lg:grid-cols-12 items-start"
      >
        {/* Left: Shipping & Payment */}
        <div className="lg:col-span-7 space-y-6">
          {/* Shipping Address */}
          <section className="rounded-2xl border border-[#EAE5DD] bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-zinc-900">
                1. Delivery Address
              </h2>
              {savedAddresses.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {savedAddresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => {
                        setFullName(addr.fullName);
                        setPhone(addr.phone);
                        setStreet(addr.street);
                        setCity(addr.city);
                        setStateName(addr.state);
                        setPin(addr.pincode);
                      }}
                      className="rounded-full border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-1 text-[11px] font-semibold text-zinc-700 hover:border-[#E85D22] cursor-pointer"
                    >
                      Use {addr.label} ({addr.pincode})
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Phone Number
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

            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                Street Address / Flat / Landmark
              </label>
              <input
                required
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  City
                </label>
                <input
                  required
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  State
                </label>
                <input
                  required
                  type="text"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Pincode
                </label>
                <input
                  required
                  type="text"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-mono focus:border-[#E85D22] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="rounded-2xl border border-[#EAE5DD] bg-white p-6 space-y-4">
            <h2 className="text-base font-bold text-zinc-900">
              2. Payment Method
            </h2>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  id: "UPI" as const,
                  label: "UPI (GPay / PhonePe)",
                  icon: Smartphone,
                },
                {
                  id: "Card" as const,
                  label: "Credit / Debit Card",
                  icon: CreditCard,
                },
                {
                  id: "COD" as const,
                  label: "Cash on Delivery",
                  icon: Banknote,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#E85D22] bg-[#E85D22]/5 ring-2 ring-[#E85D22]/20"
                        : "border-[#EAE5DD] bg-[#FAF8F5] hover:border-zinc-300"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        active ? "text-[#E85D22]" : "text-zinc-600"
                      }`}
                    />
                    <span className="text-xs font-semibold text-zinc-900">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 rounded-2xl border border-[#EAE5DD] bg-white p-6 space-y-5">
          <h2 className="text-base font-bold text-zinc-900">Order Summary</h2>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedVariant ?? "default"}`}
                className="flex items-center gap-3"
              >
                <img
                  src={assetUrl(item.product.image)}
                  alt={item.product.name}
                  className="h-12 w-12 rounded-lg object-cover bg-zinc-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-zinc-900 truncate">
                    {item.product.name}
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Qty {item.quantity}
                    {item.selectedVariant ? ` · ${item.selectedVariant}` : ""}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-zinc-900">
                  {formatINR(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-[#EAE5DD] pt-4 text-sm">
            <div className="flex justify-between text-zinc-600">
              <span>Subtotal</span>
              <span className="font-mono">{formatINR(cartSubtotal)}</span>
            </div>
            {cartDiscount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Discount</span>
                <span className="font-mono">-{formatINR(cartDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-zinc-600">
              <span>Delivery</span>
              <span className="font-mono">
                {cartDeliveryFee === 0 ? "FREE" : formatINR(cartDeliveryFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#EAE5DD] pt-3 text-base font-bold text-zinc-900">
              <span>Total Payable</span>
              <span className="font-mono">{formatINR(cartTotal)}</span>
            </div>
          </div>

          <button
            id="place-order-button"
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E85D22] py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#C94A14] transition-colors cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Place Order · {formatINR(cartTotal)}</span>
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
            <Lock className="h-3.5 w-3.5" />
            256-bit encrypted Dukan Checkout
          </p>
        </aside>
      </form>
    </div>
  );
}
