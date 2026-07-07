/** Modèles de données — miroir des futures réponses API. */

export interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: "Mode" | "Maison" | "Tech" | "Épicerie fine";
  priceAr: number;
  oldPriceAr?: number;
  rating: number;
  reviewCount: number;
  description: string;
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  gradients: string[];
  badge?: "Top vente" | "Nouveau" | "Promo";
  stock: number;
  reviews: Review[];
}

export interface CartItem {
  productId: string;
  name: string;
  priceAr: number;
  gradient: string;
  quantity: number;
  size?: string;
  color?: string;
}

export type OrderStatus = "confirmee" | "preparation" | "livraison" | "livree";

export interface Order {
  number: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  customer: { name: string; phone: string; address: string; city: string };
  payment: { method: "mvola" | "orange" | "airtel"; reference: string };
}

export interface PromoCode {
  code: string;
  label: string;
  /** pourcentage (0-1) ou montant fixe en Ar */
  kind: "percent" | "fixed";
  value: number;
}
