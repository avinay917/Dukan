"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Drawer } from "vaul";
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

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  return (
    <Drawer.Root open={cartOpen} onOpenChange={setCartOpen}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs" />
        <Drawer.Content className="fixed bottom-0 left-1/2 z-50 flex max-h-[85dvh] w-full max-w-[412px] -translate-x-1/2 flex-col rounded-t-3xl bg-[#FAF8F5] shadow-2xl outline-none">
          {/* Native Swipe Handle */}
          <div className="flex justify-center bg-white pt-3 pb-1 rounded-t-3xl">
            <div className="h-1.5 w-11 rounded-full bg-zinc-300" />
          </div>

          <div className="flex items-center justify-between border-b border-[#EAE5DD] bg-white px-5 py-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-[#E85D22]" />
              <Drawer.Title className="text-base font-extrabold text-zinc-900">
                Your Cart
              </Drawer.Title>
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-bold text-zinc-600">
                {cart.reduce((s, i) => s + i.quantity, 0)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="Close cart"
              className="rounded-full bg-zinc-100 p-1.5 text-zinc-600 hover:text-zinc-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-[#EAE5DD] text-zinc-400">
                  <ShoppingBag className="h-7 w-7" />
                </div>
                <p className="text-sm font-bold text-zinc-900">
                  Your Dukan cart is empty
                </p>
                <p className="mt-1 text-xs text-zinc-500 max-w-xs">
                  Tap ADD on any item to start filling your basket.
                </p>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="mt-4 rounded-xl bg-[#E85D22] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Browse Store
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedVariant ?? "default"}`}
                  className="flex gap-3 rounded-2xl border border-[#EAE5DD] bg-white p-3"
                >
                  <img
                    src={assetUrl(item.product.image)}
                    alt={item.product.name}
                    className="h-16 w-16 rounded-xl object-cover bg-zinc-100 shrink-0"
                  />
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${item.product.id}`}
                          onClick={() => setCartOpen(false)}
                          className="text-xs font-bold text-zinc-900 line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        {item.selectedVariant && (
                          <p className="text-[11px] text-zinc-500">
                            {item.selectedVariant}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.selectedVariant)
                        }
                        aria-label="Remove item"
                        className="text-zinc-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-mono text-sm font-extrabold text-zinc-900">
                        {formatINR(item.product.price * item.quantity)}
                      </span>

                      <div className="flex items-center rounded-xl bg-[#E85D22] text-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(
                              item.product.id,
                              item.quantity - 1,
                              item.selectedVariant
                            )
                          }
                          className="px-2 py-1 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center font-mono text-xs font-bold">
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
                          className="px-2 py-1 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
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
            <div className="border-t border-[#EAE5DD] bg-white p-4 space-y-3">
              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                    <Tag className="h-3.5 w-3.5" />
                    <span>
                      <strong className="font-mono">{appliedCoupon}</strong> (-
                      {formatINR(cartDiscount)})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-emerald-700 font-bold cursor-pointer"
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
                      placeholder="Coupon (DUKAN10)"
                      className="flex-1 rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-xs font-mono uppercase placeholder:normal-case focus:border-[#E85D22] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                  {couponFeedback && (
                    <p
                      className={`mt-1 text-[11px] ${
                        couponFeedback.ok ? "text-emerald-700" : "text-red-600"
                      }`}
                    >
                      {couponFeedback.message}
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatINR(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span className="font-mono">
                      -{formatINR(cartDiscount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>Delivery</span>
                  <span className="font-mono">
                    {cartDeliveryFee === 0 ? (
                      <span className="text-emerald-700 font-bold">FREE</span>
                    ) : (
                      formatINR(cartDeliveryFee)
                    )}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#EAE5DD] pt-2 text-sm font-extrabold text-zinc-900">
                  <span>To Pay</span>
                  <span className="font-mono">{formatINR(cartTotal)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                id="cart-proceed-checkout"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E85D22] py-3.5 text-sm font-bold text-white shadow-sm active:scale-[0.98] transition-transform"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
