"use client";

import React from "react";
import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { assetUrl, formatINR } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  const discountPct = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE5DD] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#F5F2EC]">
        <Link href={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={assetUrl(product.image)}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-zinc-900/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-700 shadow-xs backdrop-blur-xs transition-colors hover:bg-white cursor-pointer"
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? "fill-[#E85D22] text-[#E85D22]" : ""
            }`}
          />
        </button>

        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute bottom-3 left-3 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
            Only {product.stock} left
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <span className="font-medium uppercase tracking-wider">
              {product.brand}
            </span>
            <span className="flex items-center gap-1 font-medium text-zinc-800">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {product.rating}
              <span className="text-zinc-400">({product.reviewCount})</span>
            </span>
          </div>

          <Link href={`/product/${product.id}`}>
            <h3 className="mt-1.5 text-sm font-semibold text-zinc-900 line-clamp-2 group-hover:text-[#E85D22] transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-base font-bold text-zinc-900">
                {formatINR(product.price)}
              </span>
              {product.mrp > product.price && (
                <span className="font-mono text-xs text-zinc-400 line-through">
                  {formatINR(product.mrp)}
                </span>
              )}
            </div>
            {discountPct > 0 && (
              <span className="text-[11px] font-semibold text-emerald-700">
                Save {discountPct}% · {product.deliveryEstimate}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={product.stock === 0}
            onClick={() => addToCart(product, 1)}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white transition-colors hover:bg-[#E85D22] disabled:bg-zinc-200 disabled:text-zinc-400 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
