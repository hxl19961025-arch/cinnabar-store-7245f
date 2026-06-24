"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useCurrencyStore } from "@/store/currencyStore";
import { formatPriceDisplay } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const currency = useCurrencyStore((s) => s.currency);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    country: "US",
    zip: "",
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-6 flex items-center justify-center">
        <div className="text-center space-y-6">
          <span className="text-7xl opacity-30">◇</span>
          <h1 className="font-serif-sc font-black text-3xl text-cream">Cart is Empty</h1>
          <p className="text-stone">Add items to your cart before checking out.</p>
          <Button href="/products" variant="primary">Browse Collection</Button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            name: item.nameEn || item.name,
            price: currency === "RMB" ? item.price : Math.round(item.price / 7.2),
            quantity: item.quantity,
          })),
          customer: form,
          currency: currency.toLowerCase(),
        }),
      });

      const data = await res.json();

      if (data.url) {
        clearCart();
        window.location.href = data.url;
      } else {
        alert("Checkout failed. Please try again.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif-sc font-black text-3xl text-cream mb-12">Checkout</h1>
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div>
              <label className="block text-sm text-cream mb-1.5">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={update("email")}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors placeholder:text-stone/30"
                placeholder="you@example.com"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-cream mb-1.5">First Name</label>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={update("firstName")}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-cream mb-1.5">Last Name</label>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={update("lastName")}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-cream mb-1.5">Address</label>
              <input
                type="text"
                required
                value={form.address}
                onChange={update("address")}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                placeholder="123 Main St"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-cream mb-1.5">City</label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={update("city")}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-cream mb-1.5">Country</label>
                <select
                  value={form.country}
                  onChange={update("country")}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                >
                  <option value="US">United States</option>
                  <option value="GB">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                  <option value="DE">Germany</option>
                  <option value="FR">France</option>
                  <option value="SG">Singapore</option>
                  <option value="MY">Malaysia</option>
                  <option value="JP">Japan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-cream mb-1.5">ZIP / Postal</label>
                <input
                  type="text"
                  required
                  value={form.zip}
                  onChange={update("zip")}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <Button type="submit" variant="primary" disabled={loading} className="w-full py-4">
              {loading ? "Processing..." : `Pay ${formatPriceDisplay(totalPrice(), currency)}`}
            </Button>
          </form>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-28 p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
              <h3 className="font-serif-sc font-bold text-cream text-lg">Order Summary</h3>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-stone truncate max-w-[180px]">
                      {item.nameEn || item.name} × {item.quantity}
                    </span>
                    <span className="text-cream font-mono shrink-0">
                      {formatPriceDisplay(item.price * item.quantity, currency)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="gold-divider" />
              <div className="flex justify-between text-base font-bold">
                <span className="text-cream">Total</span>
                <span className="text-gold font-mono">{formatPriceDisplay(totalPrice(), currency)}</span>
              </div>
              <p className="text-stone/50 text-xs">
                * Shipping costs will be calculated at the next step. Free shipping on orders over $200.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
