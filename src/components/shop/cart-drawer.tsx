"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { useCart } from "@/store/cart-store";
import { formatAr } from "@/lib/utils";

export function CartDrawer() {
  const cart = useCart();
  const items = cart.items;

  return (
    <AnimatePresence>
      {cart.drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cart.closeDrawer}
            className="fixed inset-0 z-90 bg-encre/40 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-100 flex w-full max-w-md flex-col bg-white shadow-2xl"
            role="dialog"
            aria-label="Panier"
          >
            {/* En-tête */}
            <div className="flex items-center justify-between border-b border-encre/8 px-6 py-5">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                <ShoppingBag className="size-5" /> Votre panier
                {cart.count() > 0 && (
                  <span className="rounded-full bg-signal px-2 py-0.5 text-xs font-bold text-encre">
                    {cart.count()}
                  </span>
                )}
              </h2>
              <button
                onClick={cart.closeDrawer}
                aria-label="Fermer le panier"
                className="rounded-full p-2 text-encre/60 hover:bg-nuage"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Contenu */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-nuage text-encre/40">
                  <ShoppingBag className="size-7" />
                </span>
                <p className="font-display text-lg font-semibold">Votre panier est vide</p>
                <p className="max-w-xs text-sm text-ardoise">
                  Ajoutez des produits et retrouvez-les ici — même après avoir fermé la page.
                </p>
                <Link
                  href="/boutique"
                  onClick={cart.closeDrawer}
                  className="mt-2 rounded-full bg-encre px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-encre-fonce"
                >
                  Découvrir la boutique
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {items.map((item) => {
                    const key = cart.keyOf(item);
                    return (
                      <motion.li
                        key={key}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex gap-4"
                      >
                        <div
                          className="size-20 shrink-0 rounded-2xl"
                          style={{ background: item.gradient }}
                          aria-hidden
                        />
                        <div className="flex flex-1 flex-col">
                          <p className="text-sm font-semibold leading-snug">{item.name}</p>
                          {(item.size || item.color) && (
                            <p className="text-xs text-ardoise">
                              {[item.color, item.size].filter(Boolean).join(" · ")}
                            </p>
                          )}
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full border border-encre/12">
                              <button
                                onClick={() => cart.setQuantity(key, item.quantity - 1)}
                                aria-label="Diminuer"
                                className="grid size-7 place-items-center rounded-full hover:bg-nuage"
                              >
                                <Minus className="size-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                              <button
                                onClick={() => cart.setQuantity(key, item.quantity + 1)}
                                aria-label="Augmenter"
                                className="grid size-7 place-items-center rounded-full hover:bg-nuage"
                              >
                                <Plus className="size-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-bold">{formatAr(item.priceAr * item.quantity)}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => cart.remove(key)}
                          aria-label={`Retirer ${item.name}`}
                          className="self-start rounded-full p-1.5 text-ardoise hover:bg-nuage hover:text-red-500"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* Récapitulatif */}
                <div className="border-t border-encre/8 px-6 py-5">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-ardoise">
                      <span>Sous-total</span>
                      <span>{formatAr(cart.subtotal())}</span>
                    </div>
                    {cart.discount() > 0 && (
                      <div className="flex justify-between text-signal-fonce">
                        <span>Réduction</span>
                        <span>− {formatAr(cart.discount())}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-ardoise">
                      <span>Livraison</span>
                      <span>{cart.delivery() === 0 ? "Offerte" : formatAr(cart.delivery())}</span>
                    </div>
                    <div className="flex justify-between border-t border-encre/8 pt-2 font-display text-lg font-bold">
                      <span>Total</span>
                      <span>{formatAr(cart.total())}</span>
                    </div>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={cart.closeDrawer}
                    className="mt-4 flex w-full items-center justify-center rounded-full bg-signal py-3.5 text-sm font-bold text-encre shadow-lg shadow-signal/30 transition-transform hover:scale-[1.01]"
                  >
                    Passer commande
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
