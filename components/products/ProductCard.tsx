"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { Price } from "@/components/ui/Price";
import { useCartStore } from "@/store/cartStore";

const categoryIcons: Record<string, string> = {
  "手串": "\u25CE",
  "吊坠": "\u25C6",
  "手镯": "\u25CB",
  "项链": "\u25C7",
};

const gradients: Record<string, string> = {
  "手串": "from-cinnabar/30 via-cinnabar/10 to-gold/20",
  "吊坠": "from-cinnabar-dark/30 via-cinnabar/15 to-gold/10",
  "手镯": "from-gold/20 via-cinnabar/10 to-cinnabar/20",
  "项链": "from-cinnabar/20 via-gold/10 to-cinnabar/20",
};

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const addItem = useCartStore((s) => s.addItem);
  const gradient = gradients[product.category] || "from-cinnabar/20 to-gold/10";
  const icon = categoryIcons[product.category] || "\u25C6";
  const hasImage = product.images.length > 0 && product.images[0];

  return (
    <div
      className="product-card group rounded-2xl overflow-hidden border border-white/5 bg-ink-light animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
      data-cursor-hover
    >
      {/* Image area */}
      <Link href={`/products/${product.id}`} className="block">
        <div className="aspect-[4/5] relative overflow-hidden bg-ink-muted">
          {hasImage ? (
            <Image
              src={product.images[0]}
              alt={product.nameEn}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-white/[0.03] group-hover:scale-150 transition-transform duration-700" />
                <div className="absolute w-20 h-20 rounded-full bg-white/[0.02] group-hover:scale-200 transition-transform duration-1000 delay-100" />
              </div>
            </div>
          )}

          {/* Category badge */}
          <span className="absolute top-2 md:top-4 left-2 md:left-4 px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-ink/60 backdrop-blur-sm text-[10px] md:text-xs text-cream/70 border border-white/10">
            {product.subCategory || product.category}
          </span>

          {/* Material badge */}
          {product.material && (
            <span className="absolute top-2 md:top-4 right-2 md:right-4 px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-cinnabar/20 text-[10px] md:text-xs text-cinnabar-light border border-cinnabar/20">
              {product.material.includes("\u7EA2\u7802") ? "Red Sand" : product.material.includes("\u7D2B\u91D1") ? "Purple-Gold" : "Imperial"}
            </span>
          )}

          {/* Center icon */}
          <span className="relative text-7xl text-cream/15 group-hover:text-cream/25 transition-all select-none">
            {icon}
          </span>
        </div>
      </Link>

      {/* Info */}
      <div className="p-3 md:p-5 space-y-2 md:space-y-3">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-serif-sc font-bold text-sm md:text-base text-cream group-hover:text-gold transition-colors leading-snug line-clamp-2">
            {product.nameEn}
          </h3>
        </Link>

        {/* Price row */}
        <div className="flex items-end justify-between pt-0.5 md:pt-1">
          <Price rmb={product.pricing.rmb} size="default" />
          {product.weight && (
            <span className="text-[10px] md:text-xs text-stone/50">{product.weight}</span>
          )}
        </div>

        {/* Add to cart - mobile: always visible, desktop: hover */}
        <button
          onClick={(e) => {
            e.preventDefault();
            addItem({
              productId: product.id,
              name: product.name,
              nameEn: product.nameEn,
              price: product.pricing.rmb,
            });
            window.dispatchEvent(new CustomEvent("open-cart"));
          }}
          className="w-full py-1.5 md:py-2 rounded-lg border border-white/10 text-cream/50 hover:text-cinnabar hover:border-cinnabar/40 text-[10px] md:text-xs font-medium tracking-wider uppercase transition-all md:opacity-0 md:group-hover:opacity-100"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
