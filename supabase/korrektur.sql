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

-- Die Verteilung steht nur hier. Zum Ändern: update public.korrektur_regeln set pro_person = 6;
-- Groq erlaubt gratis 200 000 Tokens am Tag, eine Korrektur braucht etwa 3500 bis 4000. Mehr als 45 insgesamt gehen kaum.
create table if not exists public.korrektur_regeln (
  nur_eine boolean primary key default true check (nur_eine),
  insgesamt integer not null default 40,
  -- davon täglich fest für Personen mit Vorrang, zugleich deren Limit
  reserviert integer not null default 10,
  -- Limit für alle anderen
  pro_person integer not null default 5
);
insert into public.korrektur_regeln default values on conflict do nothing;

-- Personen mit Vorrang. Ist niemand eingetragen, wird nichts reserviert.
create table if not exists public.korrektur_vorrang (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.korrektur_regeln enable row level security;
alter table public.korrektur_vorrang enable row level security;
revoke all on public.korrektur_regeln, public.korrektur_vorrang from anon, authenticated;

create or replace function public.korrektur_zaehlen()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  ich uuid := auth.uid();
  heute date := (now() at time zone 'Europe/Zurich')::date;
  regeln public.korrektur_regeln;
  vorrang boolean;
  meine integer;
  alle integer;
  andere integer;
  frei integer;
begin
  if ich is null then
    return 'kein-zugang';
  end if;
  -- Nacheinander zählen, damit gleichzeitige Anfragen das Limit nicht umgehen.
  perform pg_advisory_xact_lock(hashtext('korrektur_zaehlen'));
  select * into regeln from public.korrektur_regeln;
  vorrang := exists (select from public.korrektur_vorrang where user_id = ich);
  select
    coalesce(sum(n.anzahl) filter (where n.user_id = ich), 0),
    coalesce(sum(n.anzahl), 0),
    coalesce(sum(n.anzahl) filter (where v.user_id is null), 0)
  into meine, alle, andere
  from public.korrektur_nutzung n left join public.korrektur_vorrang v on v.user_id = n.user_id
  where n.tag = heute;

  if meine >= (case when vorrang then regeln.reserviert else regeln.pro_person end) then
    return 'eigenes-limit';
  end if;
  frei := regeln.insgesamt - (case when exists (select from public.korrektur_vorrang) then regeln.reserviert else 0 end);
  if alle >= regeln.insgesamt or (not vorrang and andere >= frei) then
    return 'limit';
  end if;

  insert into public.korrektur_nutzung (tag, user_id, anzahl) values (heute, ich, 1)
  on conflict (tag, user_id) do update set anzahl = public.korrektur_nutzung.anzahl + 1;
  return 'ok';
end;
$$;

revoke all on function public.korrektur_zaehlen() from public, anon;
grant execute on function public.korrektur_zaehlen() to authenticated;
