"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl, formatINR } from "@/lib/catalog";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    cartDiscount,
    cartDeliveryFee,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  if (!cartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EAE5DD] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#E85D22]" />
            <h2 className="text-base font-bold text-zinc-900">Your Cart</h2>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-600">
              {cart.reduce((s, i) => s + i.quantity, 0)} items
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-[#EAE5DD] text-zinc-400">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="text-base font-semibold text-zinc-900">
                Your Dukan cart is empty
              </p>
              <p className="mt-1 text-sm text-zinc-500 max-w-xs">
                Explore electronics, artisan homeware, fashion & fresh pantry
                essentials.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-5 rounded-xl bg-[#E85D22] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C94A14] transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedVariant ?? "default"}`}
                className="flex gap-3.5 rounded-2xl border border-[#EAE5DD] bg-white p-3.5"
              >
                <img
                  src={assetUrl(item.product.image)}
                  alt={item.product.name}
                  className="h-20 w-20 rounded-xl object-cover bg-zinc-100 shrink-0"
                />
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.product.id}`}
                        onClick={() => setCartOpen(false)}
                        className="text-sm font-semibold text-zinc-900 line-clamp-1 hover:text-[#E85D22]"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.selectedVariant)
                        }
                        aria-label="Remove item"
                        className="text-zinc-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {item.selectedVariant && (
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {item.selectedVariant}
                      </p>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-zinc-900">
                      {formatINR(item.product.price * item.quantity)}
                    </span>

                    <div className="flex items-center rounded-lg border border-[#EAE5DD] bg-[#FAF8F5]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(
                            item.product.id,
                            item.quantity - 1,
                            item.selectedVariant
                          )
                        }
                        className="p-1.5 text-zinc-600 hover:text-zinc-900"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center font-mono text-xs font-semibold text-zinc-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(
                            item.product.id,
                            item.quantity + 1,
                            item.selectedVariant
                          )
                        }
                        className="p-1.5 text-zinc-600 hover:text-zinc-900"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="border-t border-[#EAE5DD] bg-white p-5 space-y-4">
            {/* Coupon Box */}
            {appliedCoupon ? (
              <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-800 font-medium">
                  <Tag className="h-3.5 w-3.5" />
                  <span>
                    Code <strong className="font-mono">{appliedCoupon}</strong>{" "}
                    applied (-{formatINR(cartDiscount)})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-emerald-700 hover:underline font-semibold"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code (try DUKAN10)"
                    className="flex-1 rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-xs font-mono uppercase placeholder:normal-case focus:border-[#E85D22] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl border border-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white transition-colors"
                  >
                    Apply
                  </button>
                </form>
                {couponFeedback && (
                  <p
                    className={`mt-1.5 text-xs ${
                      couponFeedback.ok ? "text-emerald-700" : "text-red-600"
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
              </div>
            )}

            {/* Breakdown */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-mono">{formatINR(cartSubtotal)}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount</span>
                  <span className="font-mono">-{formatINR(cartDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>Delivery</span>
                <span className="font-mono">
                  {cartDeliveryFee === 0 ? (
                    <span className="text-emerald-700 font-semibold">FREE</span>
                  ) : (
                    formatINR(cartDeliveryFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EAE5DD] pt-2 text-base font-bold text-zinc-900">
                <span>Total</span>
                <span className="font-mono">{formatINR(cartTotal)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              id="cart-proceed-checkout"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E85D22] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#C94A14] transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
