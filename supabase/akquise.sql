-- Akquise-CRM (/admin): einmal im SQL Editor des Supabase-Projekts ausfuehren. Kann gefahrlos wiederholt werden.
-- Zugriff nur ueber den Secret key der Website: Row Level Security an, keine oeffentlichen Regeln.
create table if not exists public.akquise_kontakte (
  id text primary key,
  daten jsonb not null default '{}'::jsonb,
  geaendert timestamptz not null default now()
);
create table if not exists public.akquise_vorlagen (
  id text primary key,
  daten jsonb not null default '{}'::jsonb,
  geaendert timestamptz not null default now()
);
alter table public.akquise_kontakte enable row level security;
alter table public.akquise_vorlagen enable row level security;
revoke all on public.akquise_kontakte, public.akquise_vorlagen from anon, authenticated;
