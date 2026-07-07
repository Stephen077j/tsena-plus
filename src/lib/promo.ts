import type { PromoCode } from "@/types";

/** Codes promo actifs — côté backend, ils viendront de l'API. */
export const PROMO_CODES: PromoCode[] = [
  { code: "TSENA10", label: "-10 % sur tout", kind: "percent", value: 0.1 },
  { code: "AKORY5000", label: "-5 000 Ar de bienvenue", kind: "fixed", value: 5000 },
];

export function findPromo(code: string): PromoCode | undefined {
  return PROMO_CODES.find((p) => p.code.toLowerCase() === code.trim().toLowerCase());
}

export function computeDiscount(promo: PromoCode | undefined, subtotal: number): number {
  if (!promo) return 0;
  const raw = promo.kind === "percent" ? subtotal * promo.value : promo.value;
  return Math.min(Math.round(raw), subtotal);
}

/** Livraison : gratuite dès 200 000 Ar, sinon 8 000 Ar sur Tana. */
export function deliveryFee(subtotalAfterDiscount: number): number {
  return subtotalAfterDiscount >= 200000 || subtotalAfterDiscount === 0 ? 0 : 8000;
}
