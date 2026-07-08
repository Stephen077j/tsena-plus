"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";

import { useCart } from "@/store/cart-store";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Boutique", href: "/boutique" },
  { label: "Mode", href: "/boutique?cat=Mode" },
  { label: "Tech", href: "/boutique?cat=Tech" },
  { label: "Maison", href: "/boutique?cat=Maison" },
  { label: "Épicerie fine", href: "/boutique?cat=%C3%89picerie+fine" },
];

export function Navbar() {
  const pathname = usePathname();
  const count = useCart((s) => s.count());
  const openDrawer = useCart((s) => s.openDrawer);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-70 border-b border-encre/8 bg-white/90 backdrop-blur-md">
      {/* bandeau signal */}
      <div className="bg-encre text-center text-xs font-medium text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-5 py-2">
          <Sparkles className="size-3.5 text-signal" />
          Livraison offerte dès 200 000 Ar · Paiement Mobile Money sécurisé
        </div>
      </div>

      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5"
      >
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold">
          Tsena<span className="text-signal-fonce">+</span>
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-encre/70 transition-colors hover:text-encre"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <Link
            href="/boutique"
            aria-label="Rechercher"
            className="rounded-full p-2.5 text-encre/65 transition-colors hover:bg-nuage"
          >
            <Search className="size-5" />
          </Link>
          <button
            onClick={openDrawer}
            aria-label={`Panier (${count} article${count > 1 ? "s" : ""})`}
            className="relative rounded-full p-2.5 text-encre/65 transition-colors hover:bg-nuage"
          >
            <ShoppingBag className="size-5" />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-signal text-[11px] font-bold text-encre"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="rounded-full p-2.5 text-encre lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-encre/8 lg:hidden"
          >
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block px-6 py-3.5 text-sm font-medium text-encre/75">
                  {link.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
