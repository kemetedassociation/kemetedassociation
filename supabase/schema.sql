-- Espace admin du site Kemeted (projet Supabase « kemeted-site »).
-- Rejouable : à coller dans l'éditeur SQL de Supabase si le projet est recréé.

-- Tout le contenu modifiable vit dans une seule table.
--   articles / evenements / publications : une ligne par élément ; même id qu'un
--     élément du code = il le remplace, id nouveau = il s'ajoute, masque = il disparaît.
--   interface : textes et médias remplacés depuis le mode édition
--     (data = { site, type, original, valeur } ; site = org, museum ou saveur).
create table if not exists public.contenu (
  collection text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  masque boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (collection, id)
);

-- oeuvres : œuvres du Kemeted Museum (kemeted-association.fr), id = slug.
alter table public.contenu drop constraint if exists contenu_collection_check;
alter table public.contenu add constraint contenu_collection_check
  check (collection in ('articles', 'evenements', 'publications', 'interface', 'oeuvres'));

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text
);

create or replace function public.est_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create or replace function public.touche_contenu() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;

drop trigger if exists contenu_updated on public.contenu;
create trigger contenu_updated before update on public.contenu
  for each row execute function public.touche_contenu();

alter table public.contenu enable row level security;
alter table public.admins enable row level security;

drop policy if exists "lecture publique" on public.contenu;
create policy "lecture publique" on public.contenu for select using (true);
drop policy if exists "ecriture admin" on public.contenu;
create policy "ecriture admin" on public.contenu for all
  using (public.est_admin()) with check (public.est_admin());

drop policy if exists "admins se voient" on public.admins;
create policy "admins se voient" on public.admins for select using (public.est_admin());

-- Photos et vidéos envoyées depuis l'admin (50 Mo max par fichier en offre gratuite).
insert into storage.buckets (id, name, public, file_size_limit)
values ('medias', 'medias', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists "medias lecture" on storage.objects;
create policy "medias lecture" on storage.objects for select using (bucket_id = 'medias');
drop policy if exists "medias ajout admin" on storage.objects;
create policy "medias ajout admin" on storage.objects for insert
  with check (bucket_id = 'medias' and public.est_admin());
drop policy if exists "medias modif admin" on storage.objects;
create policy "medias modif admin" on storage.objects for update
  using (bucket_id = 'medias' and public.est_admin());
drop policy if exists "medias suppr admin" on storage.objects;
create policy "medias suppr admin" on storage.objects for delete
  using (bucket_id = 'medias' and public.est_admin());

-- Erreurs survenues dans l'admin, pour pouvoir les corriger (écriture par un admin, lecture par le propriétaire du projet).
create table if not exists public.journal (
  id bigint generated always as identity primary key,
  cree_le timestamptz not null default now(),
  message text,
  pile text,
  page text,
  navigateur text
);
alter table public.journal enable row level security;
drop policy if exists "journal ajout admin" on public.journal;
create policy "journal ajout admin" on public.journal for insert with check (public.est_admin());
