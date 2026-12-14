# BAFCO PLUS — Notes de projet

## Objectif
Plateforme multi-services (Marketplace) pour le Bénin avec ambition d'expansion africaine.
Budget : **0 FCFA** — 100% free tier services.

## Stack technique (Free Tier Only)
| Service | Usage | Free Tier Limits |
|---------|-------|------------------|
| **Supabase** | Auth, Postgres DB, Storage, Realtime, Edge Functions | 500 MB DB, 1 GB Storage, 50 MAU Auth, 2M Realtime msgs/mo |
| **Vercel** | Hosting Frontend (Next.js/Vite), Serverless Functions | 100 GB bandwidth, 100h build/mo, Hobby plan |
| **GitHub Actions** | CI/CD (lint, typecheck, test, deploy) | 2000 min/mo (public repos illimité) |
| **Resend** | Emails transactionnels | 3000 emails/mo |
| **Cloudflare** | DNS, CDN, WAF, Pages (alternative) | Gratuit |
| **Sentry** | Error tracking | 5k errors/mo |

## Architecture Frontend
- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS v4** (CSS-first, `@theme` directive)
- **React Router DOM v7** (Data APIs, loaders/actions)
- **Composants UI** réutilisables : Button, Input, Card, Badge, etc.
- **Structure dossiers** :
  ```
  src/
  ├─ components/
  │  ├─ ui/          # Composants de base (Button, Input, Card, Badge...)
  │  └─ layout/      # Header, Footer, MainLayout
  ├─ pages/
  │  ├─ public/      # Accueil, Découvrir, Boutiques, Profil public...
  │  ├─ auth/        # Login, Register, Reset password, Verify email
  │  ├─ client/      # Dashboard, Commandes, Favoris, Profil, Paiements...
  │  ├─ seller/      # Dashboard vendeur, Produits, Commandes, Stats...
  │  └─ admin/       # Dashboard admin, Users, Boutiques, Litiges...
  ├─ hooks/          # useAuth, useCart, useDebounce, useMediaQuery...
  ├─ utils/          # formatPrice, slugify, validation, date helpers...
  ├─ types/          # Interfaces TypeScript partagées
  ├─ context/        # AuthContext, CartContext, ThemeContext...
  └─ assets/         # Images, icons, fonts
  ```

## Design System (Tailwind v4 @theme)
- **Couleurs** : Primary `#1e40af` (bleu), Secondary `#059669` (vert), Accent `#dc2626` (rouge)
- **Typographie** : Inter (sans), Poppins (display)
- **Rayons** : sm 4px, md 8px, lg 12px, xl 16px, full 9999px
- **Ombres** : soft, medium, strong
- **Conteneur** : `container-main` (max-width 1280px, px-4/6/8 responsive)
- **Utilitaires composants** : `.btn`, `.btn-primary`, `.btn-secondary`, `.input`, `.card`, `.badge`, etc.

## Cahier de route — 25 étapes
1. ✅ **Init projet** : Vite + React + TS + Tailwind v4 + Router + Structure dossiers + UI Kit de base
2. **Supabase** : Projet, schema SQL (users, shops, products, orders, reviews...), RLS policies, Storage buckets
3. **Auth** : Email/password + OAuth (Google, Facebook), Email verification, Password reset, Middleware protection routes
4. **Pages publiques** : Home (hero, catégories, boutiques vedettes), Découvrir (filtres, grille, pagination), Recherche (autocomplete, filtres), Catégories, Boutiques, Détail offre (gallery, avis, panier), Profil public, À propos, Aide
5. **Header final** : Logo, Recherche globale (debounced), Navigation responsive, User menu (avatar, dropdown), Panier (badge count), Mobile drawer
6. **Footer final** : Liens organisés, Newsletter, Réseaux sociaux, Mentions légales, Sélecteur langue/devise
7. **Client Dashboard** : Sidebar navigation, Vue d'ensemble (stats, commandes récentes, favoris), Commandes (historique, statuts, détail), Favoris, Avis, Paiements (Mobile Money), Profil, Notifications, Paramètres
8. **Seller Dashboard** : Vue d'ensemble (KPIs, graphiques Recharts), Gestion boutique (infos, bannière, horaires, SEO), Produits (CRUD, variants, images, stock), Commandes (workflow statuts, étiquettes), Statistiques (ventes, conversion, top produits), Paramètres (payout, commissions, webhook)
9. **Admin Dashboard** : KPIs globaux, Users (rôles, ban, verification), Boutiques (validation, suspension), Commandes (monitoring, remboursements), Litiges (médiation), Paiements (réconciliation, fees), Stats (charts), Paramètres plateforme
10. **Panier & Checkout** : Sidebar cart, Persistance localStorage, Adresses, Livraison (calcul frais), Paiement (Mobile Money: MTN MoMo, Moov Money + Card Stripe test), Confirmation, Webhook Supabase Edge Function
11. **Paiements Mobile Money** : Intégration APIs (sandbox), Statuts temps réel (Realtime), Gestion échecs/remboursements, Reçus PDF
12. **Avis & Notes** : Système 5 étoiles + commentaires, Modération (admin + vendeur), Signalement, Réponse vendeur, Agrégation stats
13. **Messagerie temps réel** : Conversations client-vendeur, Pièces jointes, Notifications push (Supabase Realtime + Service Worker)
14. **Recherche avancée** : Full-text (Postgres tsvector), Filtres facettés, Tri (pertinence, prix, note, nouveauté), Suggestions, Historique
15. **SEO & Performance** : Meta tags dynamiques, Sitemap.xml, Robots.txt, Open Graph, JSON-LD (Product, Organization), Images WebP/AVIF, Lazy loading, Code splitting, Prefetch routes
16. **Accessibilité (WCAG 2.1 AA)** : Sémantique HTML, Focus visible, Skip links, ARIA labels, Contraste, Clavier only, Screen readers, Reduced motion
17. **PWA** : Manifest, Service Worker (Workbox), Offline fallback, Install prompt, Push notifications, Background sync
18. **Tests** : Vitest (unit), React Testing Library (components), Playwright (E2E: auth, checkout, search), CI pipeline
19. **CI/CD GitHub Actions** : Lint (ESLint), Typecheck (tsc), Tests, Build, Deploy preview (Vercel), Deploy production (main branch)
20. **Monitoring & Logs** : Sentry (errors), Vercel Analytics, Supabase Logs, Custom events (funnel)
21. **Lancement Beta** : Onboarding vendeurs (guide, support), Premières boutiques, Feedback loop, Bug bash
22. **Itérations post-lancement** : Analytics utilisateurs, Optimisation conversion, Nouvelles fonctionnalités demandées
23. **Expansion multi-pays** : i18n (fr/en/yoruba/fon), Multi-devises (XOF, NGN, GHS), Règlements locaux, Paiements locaux
24. **Échelle** : Optimisation DB (index, partitioning), CDN assets, Cache stratégies, Rate limiting, Load testing
25. **Documentation & Handoff** : Storybook composants, API docs (OpenAPI), Runbooks ops, Guide contributeurs

## Règles de développement
- **Pas de libs payantes** — tout doit être free tier ou open source
- **Mobile-first** — design responsive dès le départ
- **TypeScript strict** — `strict: true`, pas de `any`
- **Commits conventionnels** — `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`
- **Branches** : `main` (prod), `develop` (staging), `feature/*`, `fix/*`
- **Pas de secrets en dur** — variables d'env `.env.local` (gitignored)

## Variables d'environnement (exemple)
```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_RESEND_API_KEY=...
VITE_STRIPE_PUBLISHABLE_KEY=... (test mode)
```

## Prochaine étape immédiate
→ **Étape 2** : Configuration Supabase (projet, schema SQL, RLS, Storage buckets)

---
*Dernière mise à jour : 2026-12-13*