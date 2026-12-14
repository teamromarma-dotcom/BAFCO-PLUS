# Guide de configuration Supabase — BAFCO PLUS

## 🎯 Objectif
Configurer Supabase (Auth, Database, Storage, Realtime) pour le projet BAFCO PLUS en utilisant uniquement le **Free Tier**.

---

## 📋 Étape par étape

### 1. Créer un projet Supabase (gratuit)

1. Allez sur https://supabase.com/dashboard
2. Cliquez **"New Project"**
3. Choisissez votre organisation (ou créez-en une)
4. Remplissez :
   - **Name** : `bafco-plus`
   - **Database Password** : Générez un mot de passe fort (notez-le !)
   - **Region** : Choisissez la plus proche (ex: `eu-west-1` pour l'Europe / `us-east-1` pour US)
   - **Pricing Plan** : **Free** (par défaut)
5. Cliquez **"Create new project"**
6. Attendez 2-3 minutes que le projet soit prêt

---

### 2. Récupérer les clés API

Une fois le projet créé :

1. Allez dans **Settings** (icône engrenage) > **API**
2. Copiez :
   - **Project URL** (ex: `https://abcdefghijklmnop.supabase.co`)
   - **anon public** key (commence par `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
3. Ouvrez `.env.local` à la racine du projet
4. Remplacez les valeurs :
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

---

### 3. Exécuter le schéma SQL

1. Dans le dashboard Supabase, allez dans **SQL Editor** (icône base de données)
2. Cliquez **"New Query"**
3. Copiez **TOUT** le contenu de `supabase/schema.sql`
4. Collez dans l'éditeur
5. Cliquez **"Run"** (ou Ctrl+Enter)
6. Vérifiez qu'il n'y a pas d'erreurs (messages verts "Success")

⚠️ **Note** : Le script crée :
- 14 tables avec RLS activé
- 8 types enum personnalisés
- 2 fonctions utilitaires
- 2 triggers pour `updated_at`
- 1 trigger pour créer le profil à l'inscription
- Index de performance
- Vues publiques (`public_shops`, `public_products`)
- Données de seed (10 catégories par défaut)

---

### 4. Créer les buckets Storage

Allez dans **Storage** (icône dossier) > **"New Bucket"**

Créez ces 6 buckets **un par un** :

| Bucket Name | Public | File Size Limit | Allowed MIME Types |
|-------------|--------|-----------------|-------------------|
| `avatars` | ✅ Oui | 2 MB | `image/*` |
| `shop-logos` | ✅ Oui | 2 MB | `image/*` |
| `shop-banners` | ✅ Oui | 5 MB | `image/*` |
| `product-images` | ✅ Oui | 5 MB | `image/*` |
| `chat-files` | ❌ Non (privé) | 10 MB | `image/*, application/pdf` |
| `review-images` | ✅ Oui | 2 MB | `image/*` |

**Pour chaque bucket :**
1. Cliquez **"New Bucket""
2. Entrez le nom exact (ex: `avatars`)
3. Cochez/décochez **Public bucket** selon le tableau
4. Cliquez **"Create bucket"**
5. Après création, cliquez sur le bucket > **Policies** > **"New Policy"**
6. Appliquez les politiques (voir section 5)

---

### 5. Configurer les politiques Storage (RLS)

Pour chaque bucket, ajoutez ces politiques via **Storage > [bucket] > Policies > New Policy** :

#### `avatars` (public)
```sql
-- INSERT: Utilisateurs authentifiés uploadent leur propre avatar
CREATE POLICY "Users can upload own avatar" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- UPDATE: Utilisateurs mettent à jour leur propre avatar
CREATE POLICY "Users can update own avatar" ON storage.objects
FOR UPDATE TO authenticated
USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- DELETE: Utilisateurs suppriment leur propre avatar
CREATE POLICY "Users can delete own avatar" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- SELECT: Lecture publique
CREATE POLICY "Public read access" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'avatars');
```

#### `shop-logos` et `shop-banners` (public, propriétaires seulement pour écriture)
```sql
-- INSERT: Propriétaires de boutique seulement
CREATE POLICY "Shop owners can upload logo" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'shop-logos' AND
  EXISTS (SELECT 1 FROM shops WHERE shops.owner_id = auth.uid() AND shops.id::text = (storage.foldername(name))[1])
);

-- UPDATE/DELETE: Propriétaires seulement
CREATE POLICY "Shop owners can manage logo" ON storage.objects
FOR ALL TO authenticated
USING (
  bucket_id = 'shop-logos' AND
  EXISTS (SELECT 1 FROM shops WHERE shops.owner_id = auth.uid() AND shops.id::text = (storage.foldername(name))[1])
);

-- SELECT: Public
CREATE POLICY "Public read shop logos" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'shop-logos');
```
⚠️ Répétez pour `shop-banners` (remplacez `shop-logos` par `shop-banners`)

#### `product-images` (public, propriétaires boutique pour écriture)
```sql
CREATE POLICY "Shop owners can upload product images" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'product-images' AND
  EXISTS (
    SELECT 1 FROM products
    JOIN shops ON shops.id = products.shop_id
    WHERE products.id::text = (storage.foldername(name))[1]
    AND shops.owner_id = auth.uid()
  )
);

CREATE POLICY "Shop owners can manage product images" ON storage.objects
FOR ALL TO authenticated
USING (
  bucket_id = 'product-images' AND
  EXISTS (
    SELECT 1 FROM products
    JOIN shops ON shops.id = products.shop_id
    WHERE products.id::text = (storage.foldername(name))[1]
    AND shops.owner_id = auth.uid()
  )
);

CREATE POLICY "Public read product images" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'product-images');
```

#### `chat-files` (PRIVÉ - participants seulement)
```sql
CREATE POLICY "Participants can upload chat files" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'chat-files' AND
  EXISTS (
    SELECT 1 FROM conversations
    WHERE conversations.id::text = (storage.foldername(name))[1]
    AND (conversations.client_id = auth.uid() OR conversations.seller_id = auth.uid())
  )
);

CREATE POLICY "Participants can read chat files" ON storage.objects
FOR SELECT TO authenticated
USING (
  bucket_id = 'chat-files' AND
  EXISTS (
    SELECT 1 FROM conversations
    WHERE conversations.id::text = (storage.foldername(name))[1]
    AND (conversations.client_id = auth.uid() OR conversations.seller_id = auth.uid())
  )
);

CREATE POLICY "Senders can delete own chat files" ON storage.objects
FOR DELETE TO authenticated
USING (
  bucket_id = 'chat-files' AND
  EXISTS (
    SELECT 1 FROM messages
    WHERE messages.id::text = (storage.foldername(name))[2]
    AND messages.sender_id = auth.uid()
  )
);
```

#### `review-images` (public, auteurs pour écriture)
```sql
CREATE POLICY "Reviewers can upload images" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'review-images' AND
  EXISTS (
    SELECT 1 FROM reviews
    WHERE reviews.id::text = (storage.foldername(name))[1]
    AND reviews.client_id = auth.uid()
  )
);

CREATE POLICY "Reviewers can manage images" ON storage.objects
FOR ALL TO authenticated
USING (
  bucket_id = 'review-images' AND
  EXISTS (
    SELECT 1 FROM reviews
    WHERE reviews.id::text = (storage.foldername(name))[1]
    AND reviews.client_id = auth.uid()
  )
);

CREATE POLICY "Public read review images" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'review-images');
```

---

### 6. Configurer l'Authentification

Allez dans **Authentication** (icône utilisateur) > **Settings** :

#### Site URL & Redirect URLs
- **Site URL** : `http://localhost:5174` (dev) / `https://votre-domaine.vercel.app` (prod)
- **Redirect URLs** (ajoutez) :
  ```
  http://localhost:5174/**
  https://votre-domaine.vercel.app/**
  ```

#### Email Templates (optionnel mais recommandé)
Allez dans **Authentication > Email Templates** et personnalisez :
- **Confirm signup** : Lien de vérification email
- **Reset password** : Lien de réinitialisation
- **Magic link** : Connexion sans mot de passe

#### Providers OAuth (optionnel - pour plus tard)
Dans **Authentication > Providers** :
- Activez **Google** (client ID/secret depuis Google Cloud Console)
- Activez **Facebook** (app ID/secret depuis Facebook Developers)

---

### 7. Tester la connexion

1. Redémarrez le serveur de dev :
   ```bash
   npm run dev
   ```

2. Ouvrez http://localhost:5174

3. Allez sur `/inscription` et créez un compte test

4. Vérifiez dans Supabase > **Authentication > Users** que l'utilisateur apparaît

5. Vérifiez dans **Table Editor > profiles** que le profil a été créé automatiquement

---

### 8. Vérifier les tables créées

Dans **Table Editor**, vous devriez voir :
- ✅ `profiles` (avec trigger auto-création)
- ✅ `shops`
- ✅ `categories` (10 catégories par défaut)
- ✅ `products`
- ✅ `product_variants`
- ✅ `orders`
- ✅ `order_items`
- ✅ `reviews`
- ✅ `conversations`
- ✅ `messages`
- ✅ `disputes`
- ✅ `payouts`
- ✅ `notifications`
- ✅ `favorites`
- ✅ `cart_items`
- ✅ `addresses`

---

## 🔧 Dépannage courant

| Problème | Solution |
|----------|----------|
| `Missing Supabase environment variables` | Vérifiez `.env.local` existe et a les bonnes valeurs |
| `relation "profiles" does not exist` | Le SQL n'a pas été exécuté → Relancez `schema.sql` dans SQL Editor |
| `permission denied for table` | RLS non configuré → Vérifiez les policies dans l'onglet **Policies** de chaque table |
| `bucket not found` | Bucket Storage non créé → Section 4 |
| `new row violates row-level security policy` | Policy manquante ou incorrecte → Vérifiez les policies Storage et DB |

---

## ✅ Checklist de validation

- [ ] Projet Supabase créé (Free tier)
- [ ] `.env.local` configuré avec URL et Anon Key
- [ ] `schema.sql` exécuté sans erreur
- [ ] 6 buckets Storage créés avec bons paramètres
- [ ] Policies Storage appliquées sur chaque bucket
- [ ] Auth Settings : Site URL + Redirect URLs configurés
- [ ] Inscription test fonctionne (utilisateur + profil créés)
- [ ] Tables visibles dans Table Editor

---

## 📝 Prochaine étape

Une fois tout validé → **Étape 3 : Authentification complète**
- Intégration Supabase Auth dans le frontend
- Pages Login/Register/Reset password
- Protection des routes (middleware)
- Gestion des rôles (client/seller/admin)

---

*Guide créé le 2026-12-13 pour BAFCO PLUS*