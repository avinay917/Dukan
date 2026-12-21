"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, ShieldCheck, Sparkles, Truck, RefreshCw } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES, assetUrl } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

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
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-10">
      {/* Editorial Hero Section */}
      {!searchQuery && selectedCategory === "all" && (
        <section className="relative overflow-hidden rounded-3xl border border-[#EAE5DD] bg-[#F3ECE2]">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-6 lg:py-14">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#E85D22] shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                Season Edit 2026
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl leading-[1.1]">
                Everyday essentials, thoughtfully curated.
              </h1>
              <p className="mt-4 max-w-lg text-sm sm:text-base text-zinc-600 leading-relaxed">
                Discover studio-grade audio, full-grain leather carry, artisan
                ceramics, and organic pantry staples delivered fast to your
                doorstep.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E85D22] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#C94A14] transition-colors"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("electronics")}
                  className="rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  Explore Tech
                </button>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-zinc-900/10 pt-6 text-xs text-zinc-600">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#E85D22] shrink-0" />
                  <span>Free delivery ₹999+</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#E85D22] shrink-0" />
                  <span>100% Authentic</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-[#E85D22] shrink-0" />
                  <span>Easy 7-day returns</span>
                </div>
              </div>
            </div>

            <div className="relative h-64 sm:h-80 lg:h-full lg:col-span-6">
              <img
                src={assetUrl("/images/hero-banner.jpg")}
                alt="Curated Dukan lifestyle collection"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Category Filter & Sort Bar */}
      <section id="catalog" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "border border-[#EAE5DD] bg-white text-zinc-700 hover:border-zinc-300"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs font-medium text-zinc-500">
              {filteredProducts.length} products
            </span>
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-[#EAE5DD] bg-white px-3 py-2 text-xs font-semibold text-zinc-800 focus:border-[#E85D22] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#EAE5DD] bg-white p-12 text-center">
            <p className="text-base font-semibold text-zinc-900">
              No matching products found
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              Try clearing your search or switching to All Products.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
