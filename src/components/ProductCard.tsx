"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { assetUrl, formatINR } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { cart, addToCart, updateCartQty, wishlist, toggleWishlist } =
    useStore();
  const isWishlisted = wishlist.includes(product.id);
  const discountPct = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const defaultVariant = product.variants?.[0];
  const cartItem = cart.find(
    (c) =>
      c.product.id === product.id && c.selectedVariant === defaultVariant
  );
  const qtyInCart = cartItem?.quantity ?? 0;

  return (
    <motion.article
      whileTap={{ scale: 0.98 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE5DD] bg-white shadow-2xs"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#F5F2EC]">
        <Link href={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={assetUrl(product.image)}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </Link>

        {discountPct > 0 && (
          <span className="absolute left-2 top-2 rounded-lg bg-[#E85D22] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
            {discountPct}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-zinc-700 shadow-xs active:scale-90 transition-transform cursor-pointer"
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              isWishlisted ? "fill-[#E85D22] text-[#E85D22]" : ""
            }`}
          />
        </button>

        <span className="absolute bottom-2 left-2 inline-flex items-center gap-0.5 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-bold text-zinc-800 shadow-2xs">
          <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
          {product.rating}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-2.5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 truncate">
            {product.brand}
          </p>
          <Link href={`/product/${product.id}`}>
            <h3 className="mt-0.5 text-xs font-bold text-zinc-900 line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-[10px] font-medium text-emerald-700">
            {product.deliveryEstimate}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-1.5">
          <div className="min-w-0">
            <span className="block font-mono text-sm font-extrabold text-zinc-900 leading-none">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="font-mono text-[10px] text-zinc-400 line-through">
                {formatINR(product.mrp)}
              </span>
            )}
          </div>

          {qtyInCart > 0 ? (
            <div className="flex items-center rounded-xl bg-[#E85D22] text-white shadow-xs">
              <button
                type="button"
                onClick={() =>
                  updateCartQty(product.id, qtyInCart - 1, defaultVariant)
                }
                aria-label="Decrease quantity"
                className="px-2 py-1.5 active:opacity-75 cursor-pointer"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="font-mono text-xs font-bold px-1">
                {qtyInCart}
              </span>
              <button
                type="button"
                onClick={() =>
                  updateCartQty(product.id, qtyInCart + 1, defaultVariant)
                }
                aria-label="Increase quantity"
                className="px-2 py-1.5 active:opacity-75 cursor-pointer"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={product.stock === 0}
              onClick={() => addToCart(product, 1, defaultVariant)}
              className="rounded-xl border border-[#E85D22] bg-[#E85D22]/8 px-3 py-1.5 text-[11px] font-extrabold text-[#E85D22] hover:bg-[#E85D22] hover:text-white transition-colors active:scale-95 disabled:opacity-40 cursor-pointer"
            >
              ADD
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
