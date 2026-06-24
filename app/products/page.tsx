"use client";

import { useState, useMemo } from "react";
import { products, getProductsByCategory } from "@/lib/products";
import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const categories = [
  { key: null, label: "All" },
  { key: "手串", label: "Bracelets" },
  { key: "吊坠", label: "Pendants" },
  { key: "手镯", label: "Bangles" },
  { key: "项链", label: "Necklaces" },
] as const;

const materials = ["All", "帝王砂", "红砂", "紫金砂"] as const;

type SortKey = "default" | "price-asc" | "price-desc";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeMaterial, setActiveMaterial] = useState<string>("All");
  const [sort, setSort] = useState<SortKey>("default");

  const filtered = useMemo(() => {
    let result = activeCategory
      ? getProductsByCategory(activeCategory as Product["category"])
      : [...products];

    if (activeMaterial !== "All") {
      result = result.filter((p) => {
        if (!p.material && !p.materialDetail) return false;
        const matText = p.material || "";
        const matType = p.materialDetail?.type || "";
        return matText.includes(activeMaterial) || matType.includes(activeMaterial);
      });
    }

    if (sort === "price-asc") result.sort((a, b) => a.pricing.rmb - b.pricing.rmb);
    if (sort === "price-desc") result.sort((a, b) => b.pricing.rmb - a.pricing.rmb);

    return result;
  }, [activeCategory, activeMaterial, sort]);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label="Collection"
          title="Our Complete Catalog"
          subtitle="Nineteen handcrafted pieces — each one a story in cinnabar."
        />

        {/* Filters */}
        <div className="mt-12 space-y-6">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.key ?? "all"}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.key
                    ? "bg-cinnabar text-white shadow-lg shadow-cinnabar/25"
                    : "bg-white/5 text-stone hover:text-cream hover:bg-white/10 border border-white/5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Material + Sort */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="flex gap-2">
              {materials.map((mat) => (
                <button
                  key={mat}
                  onClick={() => setActiveMaterial(mat)}
                  className={`px-4 py-1.5 rounded-full text-xs transition-all ${
                    activeMaterial === mat
                      ? "bg-gold/20 text-gold border border-gold/30"
                      : "bg-white/5 text-stone/70 hover:text-cream border border-transparent"
                  }`}
                >
                  {mat === "All" ? "All Materials" : mat}
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-ink-light border border-white/10 rounded-lg px-4 py-2 text-sm text-cream focus:outline-none focus:border-gold/40"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="text-stone/50 text-sm mt-6 text-center">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
        </p>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-stone text-lg">No products match your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
