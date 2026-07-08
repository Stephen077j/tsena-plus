"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Package, Search, Truck } from "lucide-react";

import { cn } from "@/lib/utils";

const STAGES = [
  { key: "confirmee", label: "Commande confirmée", detail: "Paiement Mobile Money reçu", icon: CheckCircle2 },
  { key: "preparation", label: "En préparation", detail: "Vos articles sont emballés avec soin", icon: Package },
  { key: "livraison", label: "En cours de livraison", detail: "Le livreur est en route vers vous", icon: Truck },
  { key: "livree", label: "Livrée", detail: "Bonne réception ! Merci de votre confiance", icon: CheckCircle2 },
] as const;

function SuiviContent() {
  const params = useSearchParams();
  const [number, setNumber] = useState(params.get("n") ?? "");
  const [tracked, setTracked] = useState(params.get("n") ?? "");

  // Étape simulée déterministe à partir du numéro (démo)
  const currentStage = tracked
    ? (tracked.charCodeAt(tracked.length - 1) % 3) + 1 // 1..3
    : 0;

  return (
    <div className="mx-auto max-w-2xl px-5 py-12">
      <h1 className="font-display text-3xl font-bold">Suivre ma commande</h1>
      <p className="mt-1.5 text-sm text-ardoise">
        Entrez votre numéro de commande (format TSN-2026-XXXX) pour voir où en est votre colis.
      </p>

      <div className="mt-6 flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ardoise" />
          <input
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="TSN-2026-1234"
            aria-label="Numéro de commande"
            className="h-12 w-full rounded-full border border-encre/12 bg-nuage pl-11 pr-4 text-sm focus:border-encre focus:bg-white focus:outline-none"
          />
        </div>
        <button
          onClick={() => setTracked(number.trim())}
          disabled={number.trim().length < 4}
          className="rounded-full bg-encre px-6 text-sm font-semibold text-white disabled:opacity-50"
        >
          Suivre
        </button>
      </div>

      {tracked && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 rounded-3xl border border-encre/8 bg-white p-7"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-ardoise">Commande</p>
              <p className="font-display text-lg font-bold">{tracked.toUpperCase()}</p>
            </div>
            <span className="rounded-full bg-signal/20 px-3 py-1 text-xs font-bold text-signal-fonce">
              {STAGES[currentStage].label}
            </span>
          </div>

          {/* Timeline verticale */}
          <ol className="mt-7 space-y-1">
            {STAGES.map((stage, i) => {
              const done = i < currentStage;
              const active = i === currentStage;
              const Icon = done || active ? stage.icon : Circle;
              return (
                <li key={stage.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-full transition-colors",
                        done ? "bg-green-500 text-white" : active ? "bg-encre text-white" : "bg-nuage text-ardoise",
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    {i < STAGES.length - 1 && (
                      <span className={cn("my-1 w-0.5 flex-1", i < currentStage ? "bg-green-500" : "bg-encre/10")} style={{ minHeight: 28 }} />
                    )}
                  </div>
                  <div className={cn("pb-6", !done && !active && "opacity-50")}>
                    <p className="font-semibold">{stage.label}</p>
                    <p className="text-sm text-ardoise">{stage.detail}</p>
                    {active && (
                      <p className="mt-1 text-xs font-medium text-signal-fonce">● En cours</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-2 rounded-2xl bg-nuage p-4 text-xs text-ardoise">
            💡 Mode démonstration : l&apos;état de la commande est simulé. Avec un vrai backend,
            il serait mis à jour en temps réel via l&apos;API de suivi.
          </p>
        </motion.div>
      )}
    </div>
  );
}

export default function SuiviPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-5 py-20 text-center text-ardoise">Chargement…</div>}>
      <SuiviContent />
    </Suspense>
  );
}
