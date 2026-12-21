"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl, formatINR } from "@/lib/catalog";

export default function ProductDetailClient() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-zinc-500">
          Loading product...
        </div>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { products, addToCart, wishlist, toggleWishlist, pincode, setCartOpen } =
    useStore();

  const product = products.find((p) => p.id === params.id);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(
    product?.variants?.[0]
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-zinc-900">Product not found</h1>
        <p className="mt-2 text-sm text-zinc-500">
          This item may have been removed from the catalog.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dukan
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const discountPct = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const handleBuyNow = () => {
    addToCart(product, 1, selectedVariant ?? product.variants?.[0]);
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Store
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Product Image */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#EAE5DD] bg-white">
            <img
              src={assetUrl(product.image)}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-white">
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E85D22]">
                {product.brand}
              </span>
              <span className="flex items-center gap-1 rounded-full border border-[#EAE5DD] bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating} · {product.reviewCount} reviews
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3">
              <span className="font-mono text-3xl font-bold text-zinc-900">
                {formatINR(product.price)}
              </span>
              {product.mrp > product.price && (
                <>
                  <span className="font-mono text-base text-zinc-400 line-through">
                    {formatINR(product.mrp)}
                  </span>
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                    {discountPct}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed">
              {product.description}
            </p>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2 pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Select Option
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active =
                      (selectedVariant ?? product.variants?.[0]) === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-zinc-900 text-white shadow-xs"
                            : "border border-[#EAE5DD] bg-white text-zinc-700 hover:border-zinc-400"
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Highlights */}
            <div className="rounded-2xl border border-[#EAE5DD] bg-white p-4 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Key Highlights
              </p>
              <ul className="space-y-2">
                {product.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-zinc-700"
                  >
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Delivery Info */}
            <div className="flex items-center justify-between rounded-2xl border border-[#EAE5DD] bg-white px-4 py-3 text-xs">
              <div className="flex items-center gap-2.5 text-zinc-700">
                <Truck className="h-4 w-4 text-[#E85D22]" />
                <span>
                  Delivering to <strong className="font-mono">{pincode}</strong>{" "}
                  · <strong>{product.deliveryEstimate}</strong>
                </span>
              </div>
              <span className="flex items-center gap-1 font-semibold text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              disabled={product.stock === 0}
              onClick={() => {
                addToCart(product, 1, selectedVariant ?? product.variants?.[0]);
                setCartOpen(true);
              }}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-zinc-900 bg-white py-3.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>

            <button
              type="button"
              disabled={product.stock === 0}
              onClick={handleBuyNow}
              className="flex-1 rounded-xl bg-[#E85D22] py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#C94A14] transition-colors disabled:opacity-50 cursor-pointer"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Save to wishlist"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#EAE5DD] bg-white text-zinc-700 hover:border-zinc-300 cursor-pointer"
            >
              <Heart
                className={`h-5 w-5 ${
                  isWishlisted ? "fill-[#E85D22] text-[#E85D22]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
