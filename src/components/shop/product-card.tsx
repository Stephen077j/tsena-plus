"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Star } from "lucide-react";

import { useCart } from "@/store/cart-store";
import { cn, formatAr } from "@/lib/utils";
import type { Product } from "@/types";

const BADGE_STYLES: Record<NonNullable<Product["badge"]>, string> = {
  "Top vente": "bg-encre text-white",
  Nouveau: "bg-signal text-encre",
  Promo: "bg-red-500 text-white",
};

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);

  const quickAdd = () =>
    add({
      productId: product.id,
      name: product.name,
      priceAr: product.priceAr,
      gradient: product.gradients[0],
      quantity: 1,
      size: product.sizes?.[0],
      color: product.colors?.[0]?.name,
    });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-encre/8 bg-white transition-shadow hover:shadow-[0_18px_44px_-24px_rgb(27_42_107/0.4)]"
    >
      <div className="relative">
        <Link href={`/produit/${product.id}`} aria-label={product.name}>
          <div
            className="h-52 transition-transform duration-500 group-hover:scale-[1.04]"
            style={{ background: product.gradients[0] }}
            aria-hidden
          />
        </Link>
        {product.badge && (
          <span className={cn("absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold", BADGE_STYLES[product.badge])}>
            {product.badge}
          </span>
        )}
        <button
          onClick={quickAdd}
          aria-label={`Ajouter ${product.name} au panier`}
          className="absolute bottom-3 right-3 grid size-11 translate-y-2 place-items-center rounded-full bg-signal text-encre opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:scale-105"
        >
          <Plus className="size-5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-ardoise">{product.category}</p>
        <Link href={`/produit/${product.id}`}>
          <h3 className="mt-1 line-clamp-2 font-display text-base font-semibold leading-snug transition-colors group-hover:text-signal-fonce">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2 flex items-center gap-1 text-xs text-ardoise">
          <Star className="size-3.5 fill-signal text-signal" />
          <span className="font-semibold text-encre">{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount})</span>
        </div>
        <div className="mt-auto flex items-end gap-2 pt-4">
          <span className="font-display text-lg font-bold text-encre">{formatAr(product.priceAr)}</span>
          {product.oldPriceAr && (
            <span className="pb-0.5 text-sm text-ardoise line-through">{formatAr(product.oldPriceAr)}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
