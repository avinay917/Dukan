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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
            Saved Wishlist
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {savedProducts.length} items saved for later.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-xl border border-[#EAE5DD] bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-300"
        >
          Explore Store
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE5DD] bg-white p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-zinc-300" />
          <p className="mt-3 text-base font-semibold text-zinc-900">
            Your wishlist is empty
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Tap the heart icon on any product to save it here.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-xl bg-[#E85D22] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Discover Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
