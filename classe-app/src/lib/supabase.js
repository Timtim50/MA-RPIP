import { createClient } from '@supabase/supabase-js'
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)
// Les élèves se connectent avec un identifiant : on le convertit en e-mail interne (jamais affiché).
// Si Supabase refuse ce domaine, remplace-le par un autre domaine fictif.
export const EMAIL_DOMAIN = 'eleves.classe-app.fr'
export const toEmail = (username) => `${username.trim().toLowerCase()}@${EMAIL_DOMAIN}`
