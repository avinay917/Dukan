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
        <div className="px-4 py-12 text-xs text-zinc-500">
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
      <div className="px-4 py-16 text-center">
        <h1 className="text-lg font-bold text-zinc-900">Product not found</h1>
        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white"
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
    <div className="pb-6">
      {/* Full-bleed Mobile Product Image with Floating Back & Wishlist */}
      <div className="relative aspect-square w-full bg-[#F5F2EC]">
        <img
          src={assetUrl(product.image)}
          alt={product.name}
          className="h-full w-full object-cover"
        />

        <Link
          href="/"
          aria-label="Back to store"
          className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-sm backdrop-blur-xs"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Save to wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-zinc-800 shadow-sm backdrop-blur-xs cursor-pointer"
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? "fill-[#E85D22] text-[#E85D22]" : ""
            }`}
          />
        </button>

        {product.badge && (
          <span className="absolute bottom-3 left-3 rounded-full bg-zinc-900/90 px-3 py-1 text-[11px] font-bold text-white">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="px-4 pt-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E85D22]">
            {product.brand}
          </span>
          <span className="flex items-center gap-1 rounded-full border border-[#EAE5DD] bg-white px-2.5 py-0.5 text-xs font-bold text-zinc-800">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        <h1 className="text-xl font-extrabold tracking-tight text-zinc-900 leading-snug">
          {product.name}
        </h1>

        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-2xl font-extrabold text-zinc-900">
            {formatINR(product.price)}
          </span>
          {product.mrp > product.price && (
            <>
              <span className="font-mono text-sm text-zinc-400 line-through">
                {formatINR(product.mrp)}
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                {discountPct}% OFF
              </span>
            </>
          )}
        </div>

        <p className="text-xs text-zinc-600 leading-relaxed">
          {product.description}
        </p>

        {/* Variants */}
        {product.variants && product.variants.length > 0 && (
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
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
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-zinc-900 text-white"
                        : "border border-[#EAE5DD] bg-white text-zinc-700"
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Delivery */}
        <div className="flex items-center justify-between rounded-2xl border border-[#EAE5DD] bg-white px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-zinc-700">
            <Truck className="h-4 w-4 text-[#E85D22]" />
            <span>
              To <strong className="font-mono">{pincode}</strong> ·{" "}
              <strong>{product.deliveryEstimate}</strong>
            </span>
          </div>
          <span className="flex items-center gap-1 font-bold text-emerald-700">
            <ShieldCheck className="h-4 w-4" />
            {product.stock > 0 ? "In Stock" : "Sold Out"}
          </span>
        </div>

        {/* Highlights */}
        <div className="rounded-2xl border border-[#EAE5DD] bg-white p-4 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            Highlights
          </p>
          <ul className="space-y-1.5">
            {product.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-xs text-zinc-700"
              >
                <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 pt-2">
          <button
            type="button"
            disabled={product.stock === 0}
            onClick={() => {
              addToCart(product, 1, selectedVariant ?? product.variants?.[0]);
              setCartOpen(true);
            }}
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-zinc-900 bg-white py-3.5 text-xs font-bold text-zinc-900 active:scale-[0.99] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            Add to Cart
          </button>

          <button
            type="button"
            disabled={product.stock === 0}
            onClick={handleBuyNow}
            className="flex-1 rounded-2xl bg-[#E85D22] py-3.5 text-xs font-bold text-white shadow-sm active:scale-[0.99] cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
