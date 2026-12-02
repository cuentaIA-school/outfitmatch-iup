-- Ejecuta este script en el SQL Editor de tu proyecto en Supabase (https://supabase.com)
-- Crea las tablas para el IUP Snippet: Mi Clóset (OutfitMatch v1.0-snippet-closet)

create extension if not exists pgcrypto;

create table if not exists public.experiment_sessions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  app_version text not null default 'v1.0-snippet-closet',
  participant_role text not null check (participant_role in ('companero', 'profesor', 'evaluador')),
  participant_code text not null,
  status text not null default 'in_progress' check (status in ('in_progress', 'completed', 'incomplete')),
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  duration_seconds integer not null default 0,
  tasks_completed integer not null default 0,
  tasks_total integer not null default 4,
  completion_rate numeric(5,2) not null default 0,
  valid_garments_count integer not null default 0,
  validation_errors_count integer not null default 0,
  deletions_count integer not null default 0,
  filters_used_count integer not null default 0,
  avg_seconds_per_garment numeric(6,2) not null default 0,
  garments_per_minute numeric(6,2) not null default 0,
  precision_rate numeric(5,2) not null default 0,
  error_rework_rate numeric(5,2) not null default 0,
  viable_outfits_count integer not null default 0,
  final_closet_snapshot jsonb not null default '[]'::jsonb,
  mission_details jsonb not null default '{}'::jsonb
);

create table if not exists public.experiment_events (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.experiment_sessions(id) on delete cascade,
  created_at timestamptz not null default now(),
  app_version text not null default 'v1.0-snippet-closet',
  event_type text not null,
  payload jsonb not null default '{}'::jsonb
);

create index if not exists idx_experiment_sessions_created_at
  on public.experiment_sessions (created_at desc);

create index if not exists idx_experiment_events_session_id
  on public.experiment_events (session_id, created_at asc);

-- Permisos de esquema/tablas y políticas RLS para captura anónima y lectura de reportes en el experimento académico
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.experiment_sessions to anon, authenticated;
grant select, insert on public.experiment_events to anon, authenticated;

alter table public.experiment_sessions enable row level security;
alter table public.experiment_events enable row level security;

drop policy if exists "Allow anon insert sessions" on public.experiment_sessions;
create policy "Allow anon insert sessions"
  on public.experiment_sessions for insert
  to anon
  with check (true);

drop policy if exists "Allow anon update sessions" on public.experiment_sessions;
create policy "Allow anon update sessions"
  on public.experiment_sessions for update
  to anon
  using (true)
  with check (true);

drop policy if exists "Allow anon select sessions" on public.experiment_sessions;
create policy "Allow anon select sessions"
  on public.experiment_sessions for select
  to anon
  using (true);

drop policy if exists "Allow anon insert events" on public.experiment_events;
create policy "Allow anon insert events"
  on public.experiment_events for insert
  to anon
  with check (true);

drop policy if exists "Allow anon select events" on public.experiment_events;
create policy "Allow anon select events"
  on public.experiment_events for select
  to anon
  using (true);
