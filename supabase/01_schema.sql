-- ETAPE 1 : profils, espaces, matieres, droits d'acces. A executer dans Supabase > SQL Editor.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  first_name text not null,
  last_name text not null,
  section text not null check (section in ('PGR','PIM')),
  role text not null default 'student' check (role in ('student','admin')),
  status text not null default 'active' check (status in ('active','suspended')),
  created_at timestamptz not null default now()
);
create table public.spaces (code text primary key, name text not null);
create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  space_code text not null references public.spaces(code),
  name text not null, icon text not null default '📘', color text not null default '#6c5ce7',
  position int not null default 0
);

create function public.is_admin() returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from profiles where id = auth.uid() and role = 'admin' and status = 'active') $$;
create function public.my_section() returns text language sql stable security definer set search_path = public
as $$ select section from profiles where id = auth.uid() and status = 'active' $$;

-- Creation automatique du profil ; le tout premier compte devient administrateur.
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, username, first_name, last_name, section, role)
  values (new.id, new.raw_user_meta_data->>'username', new.raw_user_meta_data->>'first_name',
          new.raw_user_meta_data->>'last_name', new.raw_user_meta_data->>'section',
          case when not exists (select 1 from profiles) then 'admin' else 'student' end);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Un eleve ne peut jamais modifier son propre role, statut ou section.
create function public.protect_profile() returns trigger language plpgsql as $$
begin
  if not public.is_admin() and (new.role <> old.role or new.status <> old.status or new.section <> old.section) then
    raise exception 'Modification non autorisee';
  end if; return new;
end $$;
create trigger protect_profile before update on public.profiles for each row execute function public.protect_profile();

alter table profiles enable row level security;
alter table spaces enable row level security;
alter table subjects enable row level security;
create policy "profils lisibles" on profiles for select to authenticated using (true);
create policy "modifier son profil" on profiles for update to authenticated using (id = auth.uid() or is_admin());
create policy "admin supprime profils" on profiles for delete to authenticated using (is_admin());
create policy "espaces lisibles" on spaces for select to authenticated using (true);
create policy "admin gere espaces" on spaces for all to authenticated using (is_admin()) with check (is_admin());
create policy "matieres selon section" on subjects for select to authenticated
  using (space_code = 'COMMUN' or space_code = my_section() or is_admin());
create policy "admin gere matieres" on subjects for all to authenticated using (is_admin()) with check (is_admin());

insert into spaces values ('PGR','PGR'), ('PIM','PIM'), ('COMMUN','Commun');
insert into subjects (space_code, name, icon, color, position) values
 ('PGR','Cours professionnels PGR','💼','#6c5ce7',1),
 ('PIM','Cours professionnels PIM','🛠️','#00b894',1),
 ('COMMUN','Mathématiques','📐','#0984e3',1), ('COMMUN','Français','📖','#e17055',2),
 ('COMMUN','Histoire-Géographie','🌍','#fdcb6e',3), ('COMMUN','PSE','🩺','#e84393',4),
 ('COMMUN','Économie-Gestion','📊','#00cec9',5), ('COMMUN','Physique','⚛️','#6c5ce7',6),
 ('COMMUN','Anglais','🇬🇧','#d63031',7), ('COMMUN','Art appliqué','🎨','#a29bfe',8);
