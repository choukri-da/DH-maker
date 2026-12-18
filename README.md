# D.H-maker

Marketplace d'accessoires et d'équipements pour la maison, l'automobile, les hôtels et restaurants, le jardin, le chauffage, la plomberie et le nettoyage.

## Installation

```bash
npm install
```

## Configuration Supabase

1. Copiez `.env.example` vers `.env.local`.
2. Renseignez les valeurs réelles de votre projet Supabase :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Ne publiez jamais le fichier `.env.local` et ne placez aucune clé secrète dans GitHub.

## Initialiser l'administration et les bannières

1. Dans Supabase, ouvrez **SQL Editor** et exécutez `supabase/migrations/20261218_admin_storefront.sql`.
   - La migration conserve les catégories existantes en les initialisant dans les tables administrables.
   - Elle crée les tables d'administration, les politiques RLS et le bucket public `store-media`.
   - Elle ajoute aussi la colonne `subcategory` si elle n'existe pas.
2. Dans **Authentication → Users**, créez le compte administrateur avec son adresse e-mail et son mot de passe.
3. Une fois le compte créé, revenez dans **SQL Editor** et exécutez cette requête en remplaçant l'adresse :
   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'admin@exemple.com'
   on conflict (user_id) do nothing;
   ```
4. Ouvrez `/admin/login` sur le site et connectez-vous avec ce compte.

L'inscription publique de la page `/auth` ne donne aucun droit administrateur. Seuls les comptes présents dans `public.admin_users` peuvent ouvrir et modifier le tableau de bord.

## Lancer le site

```bash
npm run dev
```

Ouvrez ensuite http://localhost:3000.
