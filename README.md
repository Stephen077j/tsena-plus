# 🛍️ Tsena+ — La marketplace moderne de Madagascar

**Site en ligne : https://stephen077j.github.io/tsena-plus/**

Boutique en ligne complète (frontend) : mode, tech, maison et épicerie fine, avec
panier animé, checkout multi-étapes et paiement Mobile Money. Conçue pour un concours
de design UI/UX — niveau Awwwards.

> **Design** : énergique et net — bleu profond `#1B2A6B`, jaune signal `#FFC93C`, blanc.
> **Stack** : Next.js 15 · React 19 · TypeScript strict · Tailwind CSS v4 · Framer Motion ·
> Zustand · TanStack Query · React Hook Form + Zod · Axios.

---

## ✨ Aperçu

**Accueil — hero, mosaïque de catégories, réassurance :**

![Accueil Tsena+](docs/screenshots/home.png)

**Fiche produit — galerie zoom, variantes couleur/taille, avis vérifiés :**

![Fiche produit](docs/screenshots/produit.png)

---

## ✨ Fonctionnalités

### Parcours d'achat complet
- 🛒 **Panier drawer animé** (Framer Motion) avec calculs en direct : sous-total, réduction, livraison, total
- 🎟️ **Codes promo** — `TSENA10` (−10 %) et `AKORY5000` (−5 000 Ar), validés côté client
- 🚚 **Livraison intelligente** — offerte dès 200 000 Ar, sinon 8 000 Ar
- 💳 **Checkout multi-étapes** : Livraison → Paiement Mobile Money → Confirmation
  - Stepper visuel, validation Zod à chaque étape
  - Choix MVola / Orange Money / Airtel Money
  - Numéro de commande + référence de transaction générés (`TSN-2026-XXXX`, `SIM-MVO-…`)
- 📦 **Suivi de commande** — timeline de statut (confirmée → préparation → livraison → livrée)

### Catalogue & produit
- 🔍 Recherche instantanée + filtres par catégorie + tri (popularité / prix)
- 🖼️ Fiche produit : galerie multi-visuels avec **zoom au survol**, sélection de
  **variantes** (couleur + taille), quantité, indicateur de stock
- ⭐ **Avis clients** avec note, achat vérifié et date
- ➕ Ajout rapide au panier depuis la grille

### Sous le capot
- 🗃️ **State management Zustand** persisté (`localStorage`) — le panier survit au
  rechargement, clé unique par variante (produit + couleur + taille)
- 🔌 **Architecture backend-ready** — les composants ne parlent qu'aux hooks TanStack
  Query, qui appellent `services/api.ts`. Basculer sur une vraie API REST = changer
  `NEXT_PUBLIC_API_MODE=live` + l'URL, **sans toucher aux composants**.
- ♿ Accessibilité : rôles ARIA, `aria-pressed`, labels, focus visibles, skip-link
- 📱 Responsive mobile → ultra-wide

## 🏗️ Architecture backend-ready

```
Composants  →  hooks (TanStack Query)  →  services/api.ts  →  mock JSON ⇄ Axios (REST)
                                                              ↕
                                          NEXT_PUBLIC_API_MODE = "mock" | "live"
```

```
src/
├── app/              # Pages : accueil, boutique, produit/[id], checkout, suivi
├── components/
│   ├── layout/       # Navbar, Footer
│   └── shop/         # CartDrawer, ProductCard
├── services/         # api.ts (mock⇄live), endpoints.ts
├── store/            # cart-store.ts (Zustand persisté : variantes, promo, totaux)
├── hooks/            # use-api.ts (useProducts, useProduct, useCheckout)
├── lib/              # utils, promo.ts (codes + calcul livraison)
├── types/            # modèles TypeScript stricts
└── data/             # products.json (réponses API simulées)
```

## 🧑‍💻 Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## 🔄 Brancher un vrai backend

```bash
# .env.local
NEXT_PUBLIC_API_MODE=live
NEXT_PUBLIC_API_URL=https://api.votre-domaine.mg
```

Les endpoints attendus sont déclarés dans `src/services/endpoints.ts`
(`GET /products`, `GET /products/:id`, `POST /orders`). Aucune modification des
composants n'est nécessaire.

---

**Joel Stephen** — Développeur Front-End
📧 bertin.andry@gmail.com · 🐙 [github.com/Stephen077j](https://github.com/Stephen077j)
