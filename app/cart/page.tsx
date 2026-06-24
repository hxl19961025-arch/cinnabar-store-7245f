"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useCurrencyStore } from "@/store/currencyStore";
import { CurrencyToggle, formatPriceDisplay } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();
  const currency = useCurrencyStore((s) => s.currency);

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-6 flex items-center justify-center">
        <div className="text-center space-y-6">
          <span className="text-7xl opacity-30">◇</span>
          <h1 className="font-serif-sc font-black text-3xl text-cream">Your Cart is Empty</h1>
          <p className="text-stone">Discover our collection and find your piece.</p>
          <Button href="/products" variant="primary">Explore Collection</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Shopping Cart" centered={false} />
        <div className="mt-2 flex justify-end">
          <CurrencyToggle />
        </div>

        <div className="mt-8 space-y-4">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5"
            >
              <div className="w-24 h-24 rounded-xl bg-ink-muted flex items-center justify-center shrink-0">
                <span className="text-3xl opacity-30">◆</span>
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.productId}`}
                  className="text-cream font-medium hover:text-gold transition-colors"
                >
                  {item.name}
                </Link>
                <p className="text-stone text-sm truncate">{item.nameEn}</p>
                <p className="text-gold font-mono mt-2">
                  {formatPriceDisplay(item.price, currency)}
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-cream/60 hover:border-cinnabar hover:text-cinnabar transition-colors"
                  >
                    -
                  </button>
                  <span className="text-cream w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-cream/60 hover:border-cinnabar hover:text-cinnabar transition-colors"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="ml-auto px-3 py-1 text-xs text-stone hover:text-cinnabar transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-cream font-bold font-mono">
                  {formatPriceDisplay(item.price * item.quantity, currency)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
          <div className="flex items-center justify-between text-lg">
            <span className="text-cream font-medium">Total</span>
            <span className="text-gold font-bold font-mono text-2xl">
              {formatPriceDisplay(totalPrice(), currency)}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Button
              variant="ghost"
              onClick={clearCart}
              className="text-stone hover:text-cinnabar"
            >
              Clear Cart
            </Button>
            <Button href="/checkout" variant="primary" className="flex-1">
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
