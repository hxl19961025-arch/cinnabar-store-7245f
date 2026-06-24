"use client";

import { useCurrencyStore, type Currency } from "@/store/currencyStore";

export function formatPriceDisplay(priceRMB: number, currency: Currency): string {
  if (currency === "RMB") return `¥${priceRMB.toLocaleString()}`;
  const usd = priceRMB / 7.2;
  return `$${usd.toFixed(0)}`;
}

export function Price({
  rmb,
  size = "default",
}: {
  rmb: number;
  size?: "sm" | "default" | "lg";
}) {
  const currency = useCurrencyStore((s) => s.currency);
  const sizeClasses = {
    sm: "text-sm",
    default: "text-xl font-bold",
    lg: "text-3xl font-bold",
  };

  return (
    <span className={`${sizeClasses[size]} text-cinnabar-light font-mono tabular-nums`}>
      {formatPriceDisplay(rmb, currency)}
    </span>
  );
}

export function CurrencyToggle() {
  const currency = useCurrencyStore((s) => s.currency);
  const toggle = useCurrencyStore((s) => s.toggle);
  const setCurrency = useCurrencyStore((s) => s.setCurrency);

  return (
    <div className="flex items-center gap-1 bg-ink-muted rounded-full p-0.5">
      {(["USD", "RMB"] as Currency[]).map((c) => (
        <button
          key={c}
          onClick={() => setCurrency(c)}
          className={`px-3 py-1 text-xs rounded-full transition-all ${
            currency === c
              ? "bg-cinnabar text-white"
              : "text-stone hover:text-cream"
          }`}
        >
          {c === "USD" ? "$" : "¥"}
        </button>
      ))}
    </div>
  );
}
