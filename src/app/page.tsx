"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Truck, Wallet } from "lucide-react";

import { useProducts } from "@/hooks/use-api";
import { ProductCard } from "@/components/shop/product-card";
import { formatAr } from "@/lib/utils";

const PERKS = [
  { icon: Truck, title: "Livraison rapide", text: "24-48 h sur Antananarivo, offerte dès 200 000 Ar." },
  { icon: Wallet, title: "Mobile Money", text: "MVola, Orange & Airtel Money — paiement sécurisé." },
  { icon: ShieldCheck, title: "Produits vérifiés", text: "Qualité contrôlée, retours faciles sous 7 jours." },
];

const CATEGORIES = [
  { name: "Mode", gradient: "linear-gradient(135deg,#A8C6E8,#1B2A6B)" },
  { name: "Tech", gradient: "linear-gradient(135deg,#2b2b2b,#111)" },
  { name: "Maison", gradient: "linear-gradient(135deg,#D9C9A8,#8a5a2e)" },
  { name: "Épicerie fine", gradient: "linear-gradient(135deg,#8a5a2e,#241208)" },
];

export default function HomePage() {
  const { data: products, isLoading } = useProducts();

  const topSales = (products ?? []).filter((p) => p.badge === "Top vente").slice(0, 4);
  const bestValue = (products ?? []).slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-encre text-white">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(600px_400px_at_85%_10%,rgb(255_201_60/0.25)_0%,transparent_60%)]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-24">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-signal"
            >
              <Sparkles className="size-3.5" /> {products?.length ?? "…"} produits, livrés chez vous
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-5 font-display text-5xl font-bold leading-[1.05] md:text-6xl"
            >
              Tout Madagascar,
              <br />
              <span className="text-signal">dans un panier.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70"
            >
              Mode, tech, maison et épicerie fine sélectionnées avec soin. Paiement
              Mobile Money, livraison express, retours faciles.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                href="/boutique"
                className="flex items-center gap-2 rounded-full bg-signal px-7 py-3.5 text-sm font-bold text-encre shadow-lg shadow-signal/30 transition-transform hover:scale-[1.02]"
              >
                Explorer la boutique <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/suivi"
                className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Suivre ma commande
              </Link>
            </motion.div>
          </div>

          {/* Catégories mosaïque */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.name}
                href={`/boutique?cat=${encodeURIComponent(cat.name)}`}
                className="group relative h-36 overflow-hidden rounded-3xl"
                style={{ marginTop: i % 2 ? 24 : 0 }}
              >
                <div
                  aria-hidden
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                  style={{ background: cat.gradient }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-4 left-4 font-display text-lg font-bold">
                  {cat.name}
                </span>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Avantages */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {PERKS.map((p) => (
            <div key={p.title} className="flex gap-4 rounded-3xl border border-encre/8 bg-white p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-signal/15 text-signal-fonce">
                <p.icon className="size-5" />
              </span>
              <div>
                <h2 className="font-display text-base font-semibold">{p.title}</h2>
                <p className="mt-1 text-sm text-ardoise">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top ventes */}
      <ProductRow title="Les tops ventes" subtitle="Ce que Tana s'arrache en ce moment." loading={isLoading} products={topSales.length ? topSales : bestValue} />

      {/* Bandeau promo */}
      <section className="mx-auto max-w-6xl px-5 py-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-signal px-8 py-12 text-encre md:px-14">
          <div className="relative max-w-lg">
            <p className="font-display text-3xl font-bold leading-snug">
              −10 % sur votre première commande
            </p>
            <p className="mt-2 text-sm text-encre/70">
              Utilisez le code <strong className="rounded-md bg-encre px-2 py-0.5 font-mono text-signal">TSENA10</strong> au moment du paiement.
            </p>
            <Link
              href="/boutique"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-encre px-7 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              J&apos;en profite <ArrowRight className="size-4" />
            </Link>
          </div>
          <span aria-hidden className="absolute -bottom-6 right-6 font-display text-[150px] font-bold leading-none text-encre/10">
            −10%
          </span>
        </div>
      </section>

      {/* Nouveautés */}
      <ProductRow
        title="À découvrir"
        subtitle="Les dernières trouvailles sélectionnées par l'équipe."
        loading={isLoading}
        products={(products ?? []).slice(2, 6)}
        cta
      />
    </>
  );
}

function ProductRow({
  title,
  subtitle,
  products,
  loading,
  cta,
}: {
  title: string;
  subtitle: string;
  products: ReturnType<typeof useProducts>["data"];
  loading: boolean;
  cta?: boolean;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-1 text-sm text-ardoise">{subtitle}</p>
        </div>
        {cta && (
          <Link href="/boutique" className="text-sm font-semibold text-signal-fonce hover:underline">
            Voir toute la boutique →
          </Link>
        )}
      </div>
      <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-3xl bg-nuage" />
            ))
          : (products ?? []).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
