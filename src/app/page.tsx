"use client";

import React, { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES, assetUrl } from "@/lib/catalog";
import { CategoryId } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const CATEGORY_THUMBS: Record<CategoryId, string> = {
  all: "/images/hero-banner.jpg",
  electronics: "/images/electronics.jpg",
  fashion: "/images/fashion.jpg",
  home: "/images/home-decor.jpg",
  groceries: "/images/groceries.jpg",
  footwear: "/images/sneakers.jpg",
};

export default function HomePage() {
  const { products, searchQuery, selectedCategory, setSelectedCategory } =
    useStore();
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat =
        selectedCategory === "all" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, searchQuery, selectedCategory, sortBy]);

  return (
    <div className="px-4 py-4 space-y-5">
      {/* Visual Story-Style Category Scroller */}
      <section className="flex items-start gap-3 overflow-x-auto pb-1 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className="flex shrink-0 flex-col items-center gap-1.5 w-16 cursor-pointer active:scale-95 transition-transform"
            >
              <div
                className={`h-14 w-14 overflow-hidden rounded-2xl p-0.5 transition-all ${
                  active
                    ? "ring-2 ring-[#E85D22] bg-white shadow-sm"
                    : "border border-[#EAE5DD] bg-white"
                }`}
              >
                <img
                  src={assetUrl(CATEGORY_THUMBS[cat.id])}
                  alt={cat.name}
                  className="h-full w-full rounded-[13px] object-cover"
                />
              </div>
              <span
                className={`text-[11px] text-center leading-tight line-clamp-1 ${
                  active ? "font-extrabold text-[#E85D22]" : "font-medium text-zinc-600"
                }`}
              >
                {cat.name.replace(" & Kitchen", "").replace(" Products", "")}
              </span>
            </button>
          );
        })}
      </section>

      {/* Compact Mobile Hero Promo Card */}
      {!searchQuery && selectedCategory === "all" && (
        <section className="relative overflow-hidden rounded-3xl border border-[#EAE5DD] bg-[#F3ECE2] shadow-xs">
          <div className="relative h-44 w-full">
            <img
              src={assetUrl("/images/hero-banner.jpg")}
              alt="Curated Dukan lifestyle collection"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E85D22] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                <Sparkles className="h-3 w-3" />
                Season Edit
              </span>
              <h1 className="mt-1.5 text-lg font-extrabold leading-tight">
                Everyday essentials, delivered fast.
              </h1>
              <p className="mt-0.5 text-[11px] text-white/85">
                Use <strong className="font-mono">DUKAN10</strong> for 10% off
                above ₹1,000
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Section Header + Sort */}
      <section id="catalog" className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-zinc-900">
              {CATEGORIES.find((c) => c.id === selectedCategory)?.name ??
                "All Products"}
            </h2>
            <p className="text-[11px] text-zinc-500">
              {filteredProducts.length} items available
            </p>
          </div>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-xl border border-[#EAE5DD] bg-white px-2.5 py-1.5 text-[11px] font-bold text-zinc-800 focus:border-[#E85D22] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* 2-Column Mobile Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#EAE5DD] bg-white p-8 text-center">
            <p className="text-sm font-bold text-zinc-900">
              No matching products found
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Try clearing your search or switching to All.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="mt-3 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white"
            >
              Show All
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
