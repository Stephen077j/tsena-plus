/**
 * Couche d'accès aux données — mode "mock" (JSON local) ⇄ "live" (Axios).
 * Bascule : NEXT_PUBLIC_API_MODE=live + NEXT_PUBLIC_API_URL=...
 */
import axios from "axios";

import products from "@/data/products.json";
import { ENDPOINTS } from "./endpoints";
import type { CartItem, Order, Product } from "@/types";

const MODE = process.env.NEXT_PUBLIC_API_MODE ?? "mock";

export const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "/api",
  timeout: 15_000,
});

const simulate = <T>(payload: T, ms = 400): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(structuredClone(payload)), ms));

export interface CheckoutPayload {
  items: CartItem[];
  customer: Order["customer"];
  payment: { method: Order["payment"]["method"]; phone: string };
  promoCode?: string;
}

export const api = {
  async getProducts(): Promise<Product[]> {
    if (MODE === "mock") return simulate(products as Product[]);
    return (await http.get<Product[]>(ENDPOINTS.products)).data;
  },
  async getProduct(id: string): Promise<Product | undefined> {
    if (MODE === "mock") {
      return simulate((products as Product[]).find((p) => p.id === id));
    }
    return (await http.get<Product>(ENDPOINTS.product(id))).data;
  },
  async checkout(payload: CheckoutPayload): Promise<{ orderNumber: string; reference: string }> {
    if (MODE === "mock") {
      const orderNumber = `TSN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const reference = `SIM-${payload.payment.method.toUpperCase().slice(0, 3)}-${Math.random().toString(36).slice(2, 12).toUpperCase()}`;
      return simulate({ orderNumber, reference }, 900);
    }
    return (await http.post<{ orderNumber: string; reference: string }>(ENDPOINTS.checkout, payload)).data;
  },
};
