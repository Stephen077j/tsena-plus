"use client";

import { use, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";

import { useProduct, useProducts } from "@/hooks/use-api";
import { useCart } from "@/store/cart-store";
import { ProductCard } from "@/components/shop/product-card";
import { cn, formatAr } from "@/lib/utils";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: product, isLoading } = useProduct(id);
  const { data: all } = useProducts();
  const add = useCart((s) => s.add);

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | undefined>();
  const [color, setColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="h-96 animate-pulse rounded-3xl bg-nuage" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 animate-pulse rounded-full bg-nuage" />
            <div className="h-24 animate-pulse rounded-2xl bg-nuage" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Produit introuvable</h1>
        <Link href="/boutique" className="mt-4 inline-block text-signal-fonce hover:underline">
          ← Retour à la boutique
        </Link>
      </div>
    );
  }

  const canAdd = (!product.sizes || size) && (!product.colors || color);
  const related = (all ?? []).filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const addToCart = () =>
    add({
      productId: product.id,
      name: product.name,
      priceAr: product.priceAr,
      gradient: product.gradients[activeImage],
      quantity,
      size,
      color,
    });

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <Link href="/boutique" className="inline-flex items-center gap-2 text-sm text-ardoise transition-colors hover:text-encre">
        <ArrowLeft className="size-4" /> Retour à la boutique
      </Link>

      <div className="mt-5 grid gap-10 lg:grid-cols-2">
        {/* Galerie avec zoom */}
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0.6, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative h-96 overflow-hidden rounded-3xl md:h-[460px]"
          >
            <div
              className="size-full transition-transform duration-500 group-hover:scale-125"
              style={{ background: product.gradients[activeImage] }}
              aria-label={`Visuel ${activeImage + 1}`}
            />
            <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-encre backdrop-blur-sm">
              🔍 Survolez pour zoomer
            </span>
          </motion.div>
          {product.gradients.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.gradients.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Voir le visuel ${i + 1}`}
                  aria-pressed={activeImage === i}
                  className={cn(
                    "h-20 flex-1 rounded-2xl border-3 transition-all",
                    activeImage === i ? "border-encre" : "border-transparent opacity-70 hover:opacity-100",
                  )}
                  style={{ background: g }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Infos + achat */}
        <div>
          <p className="text-sm font-medium text-signal-fonce">{product.category}</p>
          <h1 className="mt-1 font-display text-3xl font-bold leading-tight md:text-4xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn("size-4", i < Math.round(product.rating) ? "fill-signal text-signal" : "text-encre/20")}
                />
              ))}
            </div>
            <span className="font-semibold">{product.rating.toFixed(1)}</span>
            <span className="text-ardoise">· {product.reviewCount} avis</span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <span className="font-display text-3xl font-bold">{formatAr(product.priceAr)}</span>
            {product.oldPriceAr && (
              <>
                <span className="pb-1 text-lg text-ardoise line-through">{formatAr(product.oldPriceAr)}</span>
                <span className="mb-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-600">
                  −{Math.round((1 - product.priceAr / product.oldPriceAr) * 100)}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-encre/70">{product.description}</p>

          {/* Couleurs */}
          {product.colors && (
            <div className="mt-6">
              <p className="text-sm font-semibold">Couleur{color ? ` : ${color}` : ""}</p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    aria-pressed={color === c.name}
                    className={cn(
                      "size-9 rounded-full border-2 transition-all",
                      color === c.name ? "border-encre ring-2 ring-encre/20" : "border-encre/15",
                    )}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Tailles */}
          {product.sizes && (
            <div className="mt-6">
              <p className="text-sm font-semibold">Taille / option{size ? ` : ${size}` : ""}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={cn(
                      "min-w-11 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all",
                      size === s ? "border-encre bg-encre text-white" : "border-encre/15 hover:border-encre/40",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantité + ajout */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1 rounded-full border border-encre/15 p-1">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuer la quantité"
                className="grid size-9 place-items-center rounded-full hover:bg-nuage"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                aria-label="Augmenter la quantité"
                className="grid size-9 place-items-center rounded-full hover:bg-nuage"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              onClick={addToCart}
              disabled={!canAdd}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-signal py-4 text-sm font-bold text-encre shadow-lg shadow-signal/30 transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag className="size-5" />
              {canAdd ? "Ajouter au panier" : "Choisissez vos options"}
            </button>
          </div>
          <p className="mt-3 text-xs text-ardoise">
            {product.stock > 10 ? "✅ En stock" : `⚠️ Plus que ${product.stock} en stock`}
          </p>

          {/* Réassurance */}
          <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-nuage p-4 text-xs text-encre/70">
            <span className="flex items-center gap-2"><Truck className="size-4 text-signal-fonce" /> Livraison 24-48 h</span>
            <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-signal-fonce" /> Paiement Mobile Money</span>
          </div>
        </div>
      </div>

      {/* Avis */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold">Avis clients ({product.reviewCount})</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {product.reviews.map((r, i) => (
            <div key={i} className="rounded-3xl border border-encre/8 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="font-semibold">{r.author}</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={cn("size-4", j < r.rating ? "fill-signal text-signal" : "text-encre/15")} />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-encre/70">{r.comment}</p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-ardoise">
                <Check className="size-3.5 text-green-600" /> Achat vérifié · {new Date(r.date).toLocaleDateString("fr-FR")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Produits liés */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">Vous aimerez aussi</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
