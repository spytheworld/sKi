create type public.message_role as enum ('user', 'ai');
create type public.session_status as enum ('active', 'completed');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create table public.personalities (
  id text primary key,
  name text not null,
  system_prompt text not null,
  difficulty integer not null
);

create table public.scenarios (
  id text primary key,
  title text not null,
  description text not null,
  personality_id text not null references public.personalities(id)
);

create table public.training_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  scenario_id text not null references public.scenarios(id),
  personality_id text not null references public.personalities(id),
  status public.session_status not null default 'active',
  score integer,
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.session_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.training_sessions(id) on delete cascade,
  role public.message_role not null,
  content text not null,
  created_at timestamptz not null default now()
);

create or replace function public.sync_auth_user_to_public_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email)
  values (new.id, coalesce(new.email, ''))
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert or update on auth.users
for each row execute function public.sync_auth_user_to_public_user();

alter table public.users enable row level security;
alter table public.training_sessions enable row level security;
alter table public.session_messages enable row level security;

create policy "Users can read themselves"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can read their sessions"
  on public.training_sessions for select
  using (auth.uid() = user_id);

create policy "Users can read messages in their sessions"
  on public.session_messages for select
  using (
    exists (
      select 1 from public.training_sessions
      where training_sessions.id = session_messages.session_id
      and training_sessions.user_id = auth.uid()
    )
  );
