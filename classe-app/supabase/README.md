# Ma classe, étape 1 : comptes, sections et menu

## Mise en route (environ 15 min)
1. Crée un projet gratuit sur https://supabase.com.
2. Authentication > Providers > Email : désactive "Confirm email" (les élèves n'ont pas d'e-mail réel).
3. SQL Editor : colle tout le fichier supabase/01_schema.sql et clique sur Run.
4. Project Settings > API : copie l'URL et la clé "anon public".
5. Copie .env.example en .env et colle-y ces deux valeurs.
6. Installe Node.js (https://nodejs.org), puis dans ce dossier : npm install, puis npm run dev.
7. Ouvre http://localhost:5173. Le premier compte créé devient administrateur : crée-le toi-même en premier.

## Mise en ligne
Pousse le dossier sur GitHub, importe-le sur https://vercel.com, ajoute les variables VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY, puis déploie.

## Si l'inscription affiche "email invalide"
Change EMAIL_DOMAIN dans src/lib/supabase.js.
