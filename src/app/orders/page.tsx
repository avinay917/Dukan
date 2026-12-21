"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MapPin, Package, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl, formatINR } from "@/lib/catalog";
import { OrderStatus } from "@/lib/types";

const STEPS: OrderStatus[] = [
  "Placed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function OrdersContent() {
  const { orders } = useStore();
  const searchParams = useSearchParams();
  const newlyPlacedId = searchParams.get("new");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
            My Orders
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Track live delivery status and view order history.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-xl border border-[#EAE5DD] bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-300"
        >
          Continue Shopping
        </Link>
      </div>

      {newlyPlacedId && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <p className="text-sm font-medium">
            Order <strong className="font-mono">{newlyPlacedId}</strong>{" "}
            confirmed! We&apos;ll keep you updated as it ships.
          </p>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE5DD] bg-white p-12 text-center">
          <Package className="mx-auto h-10 w-10 text-zinc-300" />
          <p className="mt-3 text-base font-semibold text-zinc-900">
            No orders yet
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Your placed orders and tracking timelines will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const currentStepIdx = STEPS.indexOf(order.status);
            return (
              <article
                key={order.id}
                className="rounded-2xl border border-[#EAE5DD] bg-white p-5 sm:p-6 space-y-5"
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE5DD] pb-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-bold text-zinc-900">
                        {order.id}
                      </span>
                      <span className="rounded-full bg-[#E85D22]/10 px-2.5 py-0.5 text-xs font-semibold text-[#E85D22]">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500">
                      Placed on{" "}
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}{" "}
                      · Paid via {order.paymentMethod}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="block text-xs text-zinc-500">Total</span>
                    <span className="font-mono text-base font-bold text-zinc-900">
                      {formatINR(order.total)}
                    </span>
                  </div>
                </div>

                {/* Live Tracking Timeline */}
                <div className="py-2">
                  <div className="flex items-center justify-between gap-1">
                    {STEPS.map((step, idx) => {
                      const done = idx <= currentStepIdx;
                      return (
                        <div
                          key={step}
                          className="flex flex-1 flex-col items-center text-center"
                        >
                          <div className="flex w-full items-center">
                            <div
                              className={`h-0.5 flex-1 ${
                                idx === 0
                                  ? "bg-transparent"
                                  : done
                                  ? "bg-[#E85D22]"
                                  : "bg-zinc-200"
                              }`}
                            />
                            <div
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                                done
                                  ? "bg-[#E85D22] text-white"
                                  : "bg-zinc-100 text-zinc-400"
                              }`}
                            >
                              {done ? "✓" : idx + 1}
                            </div>
                            <div
                              className={`h-0.5 flex-1 ${
                                idx === STEPS.length - 1
                                  ? "bg-transparent"
                                  : idx < currentStepIdx
                                  ? "bg-[#E85D22]"
                                  : "bg-zinc-200"
                              }`}
                            />
                          </div>
                          <span
                            className={`mt-1.5 text-[10px] sm:text-xs font-medium ${
                              done ? "text-zinc-900" : "text-zinc-400"
                            }`}
                          >
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2.5">
                  {order.items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedVariant ?? "d"}`}
                      className="flex items-center gap-3 rounded-xl bg-[#FAF8F5] p-3"
                    >
                      <img
                        src={assetUrl(item.product.image)}
                        alt={item.product.name}
                        className="h-12 w-12 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-zinc-900 truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          Qty {item.quantity}
                          {item.selectedVariant
                            ? ` · ${item.selectedVariant}`
                            : ""}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-bold text-zinc-900">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Address */}
                <div className="flex items-center gap-2 text-xs text-zinc-500 pt-1">
                  <MapPin className="h-3.5 w-3.5 text-[#E85D22] shrink-0" />
                  <span>
                    Delivering to <strong>{order.address.fullName}</strong>,{" "}
                    {order.address.street}, {order.address.city} -{" "}
                    <span className="font-mono">{order.address.pincode}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-zinc-500">
          Loading orders...
        </div>
      }
    >
      <OrdersContent />
    </Suspense>
  );
}
