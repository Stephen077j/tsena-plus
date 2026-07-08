import Link from "next/link";

const COLUMNS = [
  {
    title: "Boutique",
    links: [
      { label: "Tous les produits", href: "/boutique" },
      { label: "Mode", href: "/boutique?cat=Mode" },
      { label: "Tech", href: "/boutique?cat=Tech" },
      { label: "Maison", href: "/boutique?cat=Maison" },
    ],
  },
  {
    title: "Aide",
    links: [
      { label: "Suivre ma commande", href: "/suivi" },
      { label: "Livraison & retours", href: "/boutique" },
      { label: "Paiement Mobile Money", href: "/boutique" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-encre text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold">
            Tsena<span className="text-signal">+</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            La marketplace pensée pour Madagascar : produits vérifiés, paiement Mobile
            Money et livraison rapide à Antananarivo et dans les grandes villes.
          </p>
          <div className="mt-5 flex gap-2">
            {["MVola", "Orange Money", "Airtel Money"].map((m) => (
              <span key={m} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                {m}
              </span>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="font-display text-lg font-semibold">{col.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-signal">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © 2026 Tsena+ — Frontend de démonstration, architecture backend-ready
      </div>
    </footer>
  );
}
