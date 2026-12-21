-- Life Planner: one table holds every item, the same shape the page already uses
-- (a collection name, an id and a JSON document). Each row belongs to one user,
-- and row level security lets a signed-in user read and write only their own rows.

create table if not exists public.docs (
  owner      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  col        text not null,
  id         text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (owner, col, id)
);

alter table public.docs enable row level security;

-- The project does not grant API access to new tables automatically, so grant it to signed-in users only.
grant select, insert, update, delete on public.docs to authenticated;

create policy "Read own rows"   on public.docs for select to authenticated using (owner = (select auth.uid()));
create policy "Insert own rows" on public.docs for insert to authenticated with check (owner = (select auth.uid()));
create policy "Update own rows" on public.docs for update to authenticated using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
create policy "Delete own rows" on public.docs for delete to authenticated using (owner = (select auth.uid()));

-- Live updates between devices (a change on the phone shows on the laptop)
alter publication supabase_realtime add table public.docs;
