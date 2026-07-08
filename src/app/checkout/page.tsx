"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, CreditCard, MapPin, PackageCheck, Tag, X } from "lucide-react";

import { useCart } from "@/store/cart-store";
import { useCheckout } from "@/hooks/use-api";
import { cn, formatAr } from "@/lib/utils";

const deliverySchema = z.object({
  name: z.string().min(2, "Nom requis"),
  phone: z.string().min(8, "Téléphone invalide"),
  address: z.string().min(5, "Adresse requise"),
  city: z.string().min(2, "Ville requise"),
});
type DeliveryValues = z.infer<typeof deliverySchema>;

const PROVIDERS = [
  { key: "mvola", label: "MVola", prefix: "034 / 038", color: "#ffcc00" },
  { key: "orange", label: "Orange Money", prefix: "032 / 037", color: "#ff6600" },
  { key: "airtel", label: "Airtel Money", prefix: "033", color: "#ee1c25" },
] as const;

const STEPS = ["Livraison", "Paiement", "Confirmation"] as const;

export default function CheckoutPage() {
  const cart = useCart();
  const checkout = useCheckout();

  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState<DeliveryValues | null>(null);
  const [provider, setProvider] = useState<(typeof PROVIDERS)[number]["key"]>("mvola");
  const [payPhone, setPayPhone] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState(false);
  const [order, setOrder] = useState<{ orderNumber: string; reference: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DeliveryValues>({ resolver: zodResolver(deliverySchema) });

  // Panier vide (et pas de confirmation en cours)
  if (cart.items.length === 0 && !order) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Votre panier est vide</h1>
        <p className="mt-2 text-ardoise">Ajoutez des produits avant de passer commande.</p>
        <Link href="/boutique" className="mt-6 inline-block rounded-full bg-encre px-7 py-3 text-sm font-semibold text-white">
          Aller à la boutique
        </Link>
      </div>
    );
  }

  const applyPromo = () => {
    const ok = cart.applyPromo(promoInput);
    setPromoError(!ok);
    if (ok) setPromoInput("");
  };

  const confirmPayment = () => {
    if (!delivery) return;
    checkout.mutate(
      {
        items: cart.items,
        customer: delivery,
        payment: { method: provider, phone: payPhone },
        promoCode: cart.promoCode ?? undefined,
      },
      {
        onSuccess: (res) => {
          setOrder(res);
          setStep(2);
          cart.clear();
        },
      },
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <h1 className="font-display text-3xl font-bold">Paiement</h1>

      {/* Stepper */}
      <ol className="mt-6 flex items-center gap-2" aria-label="Étapes">
        {STEPS.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors",
                i < step ? "bg-green-500 text-white" : i === step ? "bg-encre text-white" : "bg-nuage text-ardoise",
              )}
            >
              {i < step ? <Check className="size-4" /> : i + 1}
            </span>
            <span className={cn("text-sm font-medium", i === step ? "text-encre" : "text-ardoise")}>{label}</span>
            {i < STEPS.length - 1 && <span className="h-px flex-1 bg-encre/12" />}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Colonne étape */}
        <div>
          {/* ÉTAPE 1 — Livraison */}
          {step === 0 && (
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleSubmit((v) => { setDelivery(v); setStep(1); })}
              className="space-y-4 rounded-3xl border border-encre/8 bg-white p-7"
              noValidate
            >
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                <MapPin className="size-5 text-signal-fonce" /> Adresse de livraison
              </h2>
              <Field label="Nom complet" error={errors.name?.message}>
                <input {...register("name")} className={inputClass} placeholder="Rakoto Jean" />
              </Field>
              <Field label="Téléphone" error={errors.phone?.message}>
                <input {...register("phone")} className={inputClass} placeholder="034 12 345 67" />
              </Field>
              <Field label="Adresse" error={errors.address?.message}>
                <input {...register("address")} className={inputClass} placeholder="Lot II B 45, Ambatobe" />
              </Field>
              <Field label="Ville" error={errors.city?.message}>
                <input {...register("city")} defaultValue="Antananarivo" className={inputClass} />
              </Field>
              <button type="submit" className="w-full rounded-full bg-encre py-3.5 text-sm font-semibold text-white transition-colors hover:bg-encre-fonce">
                Continuer vers le paiement
              </button>
            </motion.form>
          )}

          {/* ÉTAPE 2 — Paiement */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-5 rounded-3xl border border-encre/8 bg-white p-7"
            >
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                <CreditCard className="size-5 text-signal-fonce" /> Paiement Mobile Money
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {PROVIDERS.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => setProvider(p.key)}
                    aria-pressed={provider === p.key}
                    className={cn(
                      "rounded-2xl border-2 p-4 text-left transition-all",
                      provider === p.key ? "border-encre bg-nuage" : "border-encre/10 hover:border-encre/30",
                    )}
                  >
                    <span className="block size-6 rounded-full" style={{ background: p.color }} aria-hidden />
                    <span className="mt-2 block text-sm font-semibold">{p.label}</span>
                    <span className="text-xs text-ardoise">{p.prefix}</span>
                  </button>
                ))}
              </div>
              <Field label="Numéro à débiter">
                <input
                  value={payPhone}
                  onChange={(e) => setPayPhone(e.target.value)}
                  className={inputClass}
                  placeholder="034 12 345 67"
                />
              </Field>
              <p className="rounded-2xl bg-nuage p-4 text-xs leading-relaxed text-ardoise">
                💡 <strong>Mode démonstration</strong> : le paiement est simulé, aucune vraie
                transaction n&apos;est effectuée. Une référence de test sera générée.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setStep(0)} className="rounded-full border border-encre/15 px-6 py-3.5 text-sm font-semibold text-encre/70 hover:bg-nuage">
                  Retour
                </button>
                <button
                  onClick={confirmPayment}
                  disabled={payPhone.length < 8 || checkout.isPending}
                  className="flex-1 rounded-full bg-signal py-3.5 text-sm font-bold text-encre shadow-lg shadow-signal/30 transition-transform hover:scale-[1.01] disabled:opacity-50"
                >
                  {checkout.isPending ? "Traitement…" : `Payer ${formatAr(cart.total())}`}
                </button>
              </div>
            </motion.div>
          )}

          {/* ÉTAPE 3 — Confirmation */}
          {step === 2 && order && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-green-200 bg-green-50 p-8 text-center"
            >
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-green-500 text-white">
                <PackageCheck className="size-8" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold">Commande confirmée !</h2>
              <p className="mt-2 text-sm text-encre/70">
                Merci pour votre confiance. Vous recevrez un SMS de confirmation au numéro indiqué.
              </p>
              <div className="mx-auto mt-6 max-w-xs space-y-2 rounded-2xl bg-white p-5 text-left text-sm">
                <div className="flex justify-between">
                  <span className="text-ardoise">N° commande</span>
                  <strong>{order.orderNumber}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-ardoise">Référence paiement</span>
                  <code className="rounded bg-nuage px-1.5 text-xs">{order.reference}</code>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href={`/suivi?n=${order.orderNumber}`} className="rounded-full bg-encre px-6 py-3 text-sm font-semibold text-white">
                  Suivre ma commande
                </Link>
                <Link href="/boutique" className="rounded-full border border-encre/15 px-6 py-3 text-sm font-semibold text-encre/70 hover:bg-white">
                  Continuer mes achats
                </Link>
              </div>
            </motion.div>
          )}
        </div>

        {/* Récapitulatif */}
        {step < 2 && (
          <aside className="h-fit rounded-3xl border border-encre/8 bg-white p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-lg font-semibold">Récapitulatif</h2>
            <ul className="mt-4 space-y-3">
              {cart.items.map((item) => (
                <li key={cart.keyOf(item)} className="flex gap-3">
                  <div className="size-14 shrink-0 rounded-xl" style={{ background: item.gradient }} aria-hidden />
                  <div className="flex-1 text-sm">
                    <p className="line-clamp-1 font-medium">{item.name}</p>
                    <p className="text-xs text-ardoise">
                      {[item.color, item.size].filter(Boolean).join(" · ")} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">{formatAr(item.priceAr * item.quantity)}</span>
                </li>
              ))}
            </ul>

            {/* Code promo */}
            <div className="mt-5 border-t border-encre/8 pt-4">
              {cart.promoCode ? (
                <div className="flex items-center justify-between rounded-xl bg-green-50 px-3 py-2 text-sm">
                  <span className="flex items-center gap-1.5 font-medium text-green-700">
                    <Tag className="size-3.5" /> {cart.promoCode}
                  </span>
                  <button onClick={cart.removePromo} aria-label="Retirer le code" className="text-green-700 hover:text-red-500">
                    <X className="size-4" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    value={promoInput}
                    onChange={(e) => { setPromoInput(e.target.value); setPromoError(false); }}
                    placeholder="Code promo (TSENA10)"
                    aria-label="Code promo"
                    className={cn(inputClass, "h-11 flex-1", promoError && "border-red-400")}
                  />
                  <button onClick={applyPromo} className="rounded-xl bg-encre px-4 text-sm font-semibold text-white">
                    OK
                  </button>
                </div>
              )}
              {promoError && <p className="mt-1.5 text-xs text-red-500">Code invalide. Essayez TSENA10 ou AKORY5000.</p>}
            </div>

            {/* Totaux */}
            <div className="mt-5 space-y-1.5 border-t border-encre/8 pt-4 text-sm">
              <div className="flex justify-between text-ardoise">
                <span>Sous-total</span><span>{formatAr(cart.subtotal())}</span>
              </div>
              {cart.discount() > 0 && (
                <div className="flex justify-between text-signal-fonce">
                  <span>Réduction</span><span>− {formatAr(cart.discount())}</span>
                </div>
              )}
              <div className="flex justify-between text-ardoise">
                <span>Livraison</span>
                <span>{cart.delivery() === 0 ? "Offerte 🎉" : formatAr(cart.delivery())}</span>
              </div>
              <div className="flex justify-between border-t border-encre/8 pt-2 font-display text-lg font-bold">
                <span>Total</span><span>{formatAr(cart.total())}</span>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

const inputClass =
  "h-12 w-full rounded-2xl border border-encre/12 bg-nuage px-4 text-sm focus:border-encre focus:bg-white focus:outline-none";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-encre/70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500" role="alert">{error}</span>}
    </label>
  );
}
