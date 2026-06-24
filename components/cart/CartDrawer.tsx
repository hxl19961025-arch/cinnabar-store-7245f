"use client";

import { useCartStore } from "@/store/cartStore";
import { useCurrencyStore } from "@/store/currencyStore";
import { formatPriceDisplay } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const currency = useCurrencyStore((s) => s.currency);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-ink-light border-l border-white/5 z-[70] transition-transform duration-500 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
            <h2 className="font-serif-sc font-bold text-lg text-cream">
              Your Cart ({items.length})
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-cream/40 hover:text-cream transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <p className="text-stone text-lg">Your cart is empty</p>
                <Button href="/products" variant="outline" onClick={onClose}>
                  Explore Collection
                </Button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-4 py-4 border-b border-white/5"
                >
                  <div className="w-20 h-20 rounded-lg bg-ink-muted flex items-center justify-center shrink-0">
                    <span className="text-2xl opacity-30">◆</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-cream font-medium truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-stone truncate">{item.nameEn}</p>
                    <p className="text-sm text-gold mt-1 font-mono">
                      {formatPriceDisplay(item.price, currency)}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-cream/60 hover:border-cinnabar hover:text-cinnabar transition-colors text-sm"
                      >
                        -
                      </button>
                      <span className="text-sm text-cream w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-cream/60 hover:border-cinnabar hover:text-cinnabar transition-colors text-sm"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="ml-auto text-cream/30 hover:text-cinnabar transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="px-6 py-5 border-t border-white/5 space-y-4">
              <div className="flex items-center justify-between text-cream">
                <span className="text-sm">Subtotal</span>
                <span className="text-lg font-bold font-mono">
                  {formatPriceDisplay(totalPrice(), currency)}
                </span>
              </div>
              <Button
                href="/checkout"
                variant="primary"
                onClick={onClose}
                className="w-full"
              >
                Proceed to Checkout
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
