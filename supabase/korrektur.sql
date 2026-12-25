-- Tageslimit für die direkte Korrektur. Einmal im SQL-Editor ausführen. Ein zweiter Lauf schadet nicht.

create table if not exists public.korrektur_nutzung (
  tag date not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  anzahl integer not null default 0,
  primary key (tag, user_id)
);

-- Niemand liest oder ändert die Zahlen direkt, nur die Funktion unten.
alter table public.korrektur_nutzung enable row level security;
revoke all on public.korrektur_nutzung from anon, authenticated;

create or replace function public.korrektur_zaehlen()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  ich uuid := auth.uid();
  meine integer;
  alle integer;
  heute date := (now() at time zone 'Europe/Zurich')::date;
begin
  if ich is null then
    return 'kein-zugang';
  end if;
  -- Nacheinander zählen, damit gleichzeitige Anfragen das Limit nicht umgehen.
  perform pg_advisory_xact_lock(hashtext('korrektur_zaehlen'));
  select coalesce(sum(anzahl) filter (where user_id = ich), 0), coalesce(sum(anzahl), 0) into meine, alle
    from public.korrektur_nutzung where tag = heute;
  if meine >= 8 then
    return 'eigenes-limit';
  end if;
  -- Groq erlaubt gratis 200 000 Tokens am Tag, eine Korrektur braucht etwa 4000.
  if alle >= 40 then
    return 'limit';
  end if;
  -- Die letzten 16 sind für Personen, die heute noch keine 3 hatten. So nimmt niemand den anderen alles weg.
  if alle >= 24 and meine >= 3 then
    return 'eigenes-limit';
  end if;
  insert into public.korrektur_nutzung (tag, user_id, anzahl) values (heute, ich, 1)
  on conflict (tag, user_id) do update set anzahl = public.korrektur_nutzung.anzahl + 1;
  delete from public.korrektur_nutzung where tag < heute - 30;
  return 'ok';
end;
$$;

revoke all on function public.korrektur_zaehlen() from public, anon;
grant execute on function public.korrektur_zaehlen() to authenticated;
