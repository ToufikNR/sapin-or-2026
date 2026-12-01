-- À exécuter dans Supabase > SQL Editor.
create table if not exists public.ratings (
  tree_id text not null,
  voter_id text not null,
  score integer not null check (score between 1 and 10),
  created_at timestamptz not null default now(),
  primary key (tree_id, voter_id)
);

alter table public.ratings enable row level security;

-- Les visiteurs peuvent lire les notes agrégées/détaillées et enregistrer une note.
-- Le site ne demande ni nom, ni e-mail.
create policy "Public can read ratings"
on public.ratings for select
to anon
using (true);

create policy "Public can add ratings"
on public.ratings for insert
to anon
with check (score between 1 and 10);

create policy "Public can update own device rating"
on public.ratings for update
to anon
using (true)
with check (score between 1 and 10);

-- Active les événements temps réel pour les mises à jour du classement.
alter publication supabase_realtime add table public.ratings;