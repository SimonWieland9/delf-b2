-- Einrichtung der Lernplattform DELF B2.
-- Einmal im SQL-Editor des neuen Supabase-Projekts ausführen. Ein zweiter Lauf schadet nicht.

create table if not exists public.learning_state (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object'),
  -- Zählt jede Änderung. So überschreibt kein Gerät einen neueren Stand.
  revision integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.learning_state enable row level security;

revoke all on public.learning_state from anon, authenticated;
grant select, insert, update on public.learning_state to authenticated;

drop policy if exists "Eigenen Lernstand lesen" on public.learning_state;
create policy "Eigenen Lernstand lesen" on public.learning_state
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Eigenen Lernstand anlegen" on public.learning_state;
create policy "Eigenen Lernstand anlegen" on public.learning_state
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Eigenen Lernstand ändern" on public.learning_state;
create policy "Eigenen Lernstand ändern" on public.learning_state
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Löscht das eigene Konto. Lernstand und gezählte Korrekturen verschwinden mit (on delete cascade).
create or replace function public.konto_loeschen()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke all on function public.konto_loeschen() from public, anon;
grant execute on function public.konto_loeschen() to authenticated;
