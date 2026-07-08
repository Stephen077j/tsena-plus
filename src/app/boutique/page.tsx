"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";

import { useProducts } from "@/hooks/use-api";
import { ProductCard } from "@/components/shop/product-card";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const CATEGORIES: (Product["category"] | "Tout")[] = [
  "Tout", "Mode", "Tech", "Maison", "Épicerie fine",
];

const SORTS = [
  { key: "pop", label: "Popularité" },
  { key: "asc", label: "Prix croissant" },
  { key: "desc", label: "Prix décroissant" },
] as const;

function BoutiqueContent() {
  const searchParams = useSearchParams();
  const { data: products, isLoading } = useProducts();

  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>(
    (searchParams.get("cat") as Product["category"]) ?? "Tout",
  );
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<(typeof SORTS)[number]["key"]>("pop");

  const filtered = useMemo(() => {
    let list = (products ?? []).filter(
      (p) =>
        (category === "Tout" || p.category === category) &&
        p.name.toLowerCase().includes(query.toLowerCase()),
    );
    if (sort === "asc") list = [...list].sort((a, b) => a.priceAr - b.priceAr);
    else if (sort === "desc") list = [...list].sort((a, b) => b.priceAr - a.priceAr);
    else list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, category, query, sort]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="font-display text-4xl font-bold">La boutique</h1>
      <p className="mt-1.5 text-sm text-ardoise">
        {isLoading ? "Chargement…" : `${filtered.length} produit${filtered.length > 1 ? "s" : ""} disponible${filtered.length > 1 ? "s" : ""}`}
      </p>

      {/* Barre de recherche + tri */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ardoise" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un produit…"
            aria-label="Rechercher"
            className="h-12 w-full rounded-full border border-encre/12 bg-nuage pl-11 pr-4 text-sm focus:border-encre focus:bg-white focus:outline-none"
          />
        </div>
        <label className="flex items-center gap-2 rounded-full border border-encre/12 bg-white px-4 text-sm text-ardoise">
          <SlidersHorizontal className="size-4" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            aria-label="Trier"
            className="h-12 bg-transparent pr-2 font-medium text-encre focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Filtres catégories */}
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Catégories">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-medium transition-all",
              category === c
                ? "border-encre bg-encre text-white"
                : "border-encre/12 text-encre/65 hover:border-encre/40",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grille */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-3xl bg-nuage" />
          ))}

        {!isLoading && filtered.length === 0 && (
          <div className="col-span-full rounded-3xl border border-dashed border-encre/20 bg-white px-8 py-16 text-center">
            <p className="font-display text-xl font-semibold">Aucun produit trouvé</p>
            <p className="mt-2 text-sm text-ardoise">Essayez un autre mot-clé ou catégorie.</p>
          </div>
        )}

        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default function BoutiquePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-20 text-center text-ardoise">Chargement…</div>}>
      <BoutiqueContent />
    </Suspense>
  );
}
