import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Currency = "USD" | "RMB";

interface CurrencyStore {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  toggle: () => void;
}

export const useCurrencyStore = create<CurrencyStore>()(
  persist(
    (set, get) => ({
      currency: "USD",
      setCurrency: (c) => set({ currency: c }),
      toggle: () =>
        set({ currency: get().currency === "USD" ? "RMB" : "USD" }),
    }),
    { name: "cinnabar-currency" }
  )
);
