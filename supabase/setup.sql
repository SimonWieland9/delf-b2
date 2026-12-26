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

-- Wochenbericht: Zahlen zum Fortschritt, die jemand freiwillig teilt. Die Zeile gibt es nur, solange der Schalter unter «Datenschutz» an ist.
create table if not exists public.wochenbericht (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  -- Wer diesen Code hat, kann die Zahlen lesen. Ein neuer Eintrag bekommt einen neuen Code.
  code text not null unique default replace(gen_random_uuid()::text, '-', ''),
  zahlen jsonb not null check (jsonb_typeof(zahlen) = 'object' and length(zahlen::text) < 20000),
  seit timestamptz not null default now(),
  gelesen timestamptz
);

alter table public.wochenbericht enable row level security;

revoke all on public.wochenbericht from anon, authenticated;
grant select, delete, insert (zahlen), update (zahlen) on public.wochenbericht to authenticated;

drop policy if exists "Eigenen Wochenbericht verwalten" on public.wochenbericht;
create policy "Eigenen Wochenbericht verwalten" on public.wochenbericht
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Liest die Zahlen zu einem Code, ohne Anmeldung und ohne zu sagen, wem sie gehören. Merkt sich den Zeitpunkt für die Anzeige in der App.
create or replace function public.wochenbericht_lesen(mein_code text)
returns jsonb
language sql
security definer
set search_path = ''
as $$
  update public.wochenbericht set gelesen = now() where code = mein_code
  returning jsonb_build_object('seit', seit, 'zahlen', zahlen);
$$;

revoke all on function public.wochenbericht_lesen(text) from public;
grant execute on function public.wochenbericht_lesen(text) to anon, authenticated;

-- Alles, was über das eigene Konto gespeichert ist, für die Auskunft auf der Seite «Datenschutz».
create or replace function public.meine_daten()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  ich uuid := auth.uid();
begin
  return (
    select jsonb_build_object(
      'konto', jsonb_build_object('email', u.email, 'erstellt', u.created_at, 'letzte_anmeldung', u.last_sign_in_at),
      'anmeldungen', (
        select coalesce(jsonb_agg(jsonb_build_object('seit', s.created_at, 'zuletzt', s.updated_at, 'geraet', s.user_agent, 'ip', s.ip)), '[]')
        from auth.sessions s where s.user_id = ich
      ),
      'ki_korrekturen', (
        select coalesce(jsonb_agg(jsonb_build_object('tag', k.tag, 'anzahl', k.anzahl)), '[]')
        from public.korrektur_nutzung k where k.user_id = ich
      ),
      'ki_vorrang', exists (select from public.korrektur_vorrang v where v.user_id = ich),
      'wochenbericht', (
        select jsonb_build_object('seit', w.seit, 'gelesen', w.gelesen, 'zahlen', w.zahlen) from public.wochenbericht w where w.user_id = ich
      ),
      'lernstand', (select l.state from public.learning_state l where l.user_id = ich)
    )
    from auth.users u where u.id = ich
  );
end;
$$;

revoke all on function public.meine_daten() from public, anon;
grant execute on function public.meine_daten() to authenticated;

-- Speicherfristen: Konten verschwinden zwölf Monate nach der letzten Nutzung, gezählte Korrekturen nach 30 Tagen.
create or replace function public.aufraeumen()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.korrektur_nutzung where tag < current_date - 30;
  delete from auth.users u
  where greatest(
    u.created_at,
    u.last_sign_in_at,
    (select max(s.updated_at) from auth.sessions s where s.user_id = u.id),
    (select max(l.updated_at) from public.learning_state l where l.user_id = u.id)
  ) < now() - interval '12 months';
end;
$$;

revoke all on function public.aufraeumen() from public, anon, authenticated;

-- Läuft jede Nacht. Ein zweiter Aufruf ersetzt den Auftrag.
create extension if not exists pg_cron;
select cron.schedule('aufraeumen', '20 3 * * *', 'select public.aufraeumen()');
