"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { products, wishlist } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="px-4 py-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-zinc-900">
            Saved Wishlist
          </h1>
          <p className="text-xs text-zinc-500">
            {savedProducts.length} items saved
          </p>
        </div>
        <Link
          href="/"
          className="rounded-xl border border-[#EAE5DD] bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800"
        >
          Explore
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE5DD] bg-white p-10 text-center">
          <Heart className="mx-auto h-9 w-9 text-zinc-300" />
          <p className="mt-3 text-sm font-bold text-zinc-900">
            Your wishlist is empty
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Tap the heart icon on any product to save it here.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-xl bg-[#E85D22] px-5 py-2.5 text-xs font-bold text-white"
          >
            Discover Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
