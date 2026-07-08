"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { computeDiscount, deliveryFee, findPromo } from "@/lib/promo";
import type { CartItem } from "@/types";

/** Clé unique d'une ligne panier = produit + variante (taille/couleur). */
function lineKey(item: Pick<CartItem, "productId" | "size" | "color">) {
  return `${item.productId}::${item.size ?? ""}::${item.color ?? ""}`;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  drawerOpen: boolean;

  add: (item: CartItem) => void;
  remove: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clear: () => void;

  applyPromo: (code: string) => boolean;
  removePromo: () => void;

  openDrawer: () => void;
  closeDrawer: () => void;

  // sélecteurs dérivés
  count: () => number;
  subtotal: () => number;
  discount: () => number;
  delivery: () => number;
  total: () => number;
  keyOf: (item: Pick<CartItem, "productId" | "size" | "color">) => string;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      promoCode: null,
      drawerOpen: false,

      add: (item) => {
        const key = lineKey(item);
        const existing = get().items.find((i) => lineKey(i) === key);
        if (existing) {
          set({
            items: get().items.map((i) =>
              lineKey(i) === key ? { ...i, quantity: i.quantity + item.quantity } : i,
            ),
            drawerOpen: true,
          });
        } else {
          set({ items: [...get().items, item], drawerOpen: true });
        }
      },

      remove: (key) => set({ items: get().items.filter((i) => lineKey(i) !== key) }),

      setQuantity: (key, quantity) =>
        set({
          items:
            quantity <= 0
              ? get().items.filter((i) => lineKey(i) !== key)
              : get().items.map((i) => (lineKey(i) === key ? { ...i, quantity } : i)),
        }),

      clear: () => set({ items: [], promoCode: null }),

      applyPromo: (code) => {
        const promo = findPromo(code);
        if (!promo) return false;
        set({ promoCode: promo.code });
        return true;
      },
      removePromo: () => set({ promoCode: null }),

      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),

      count: () => get().items.reduce((n, i) => n + i.quantity, 0),
      subtotal: () => get().items.reduce((s, i) => s + i.priceAr * i.quantity, 0),
      discount: () => {
        const promo = get().promoCode ? findPromo(get().promoCode!) : undefined;
        return computeDiscount(promo, get().subtotal());
      },
      delivery: () => deliveryFee(get().subtotal() - get().discount()),
      total: () => {
        const s = get().subtotal();
        const d = get().discount();
        return s - d + deliveryFee(s - d);
      },
      keyOf: (item) => lineKey(item),
    }),
    {
      name: "tsena-cart",
      partialize: (s) => ({ items: s.items, promoCode: s.promoCode }),
    },
  ),
);
