/** Cartographie des endpoints — un seul endroit à maintenir côté backend. */
export const ENDPOINTS = {
  products: "/products",
  product: (id: string) => `/products/${id}`,
  checkout: "/orders",
  order: (number: string) => `/orders/${number}`,
} as const;
