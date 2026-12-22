-- Create the Future: teacher dashboard storage.
-- Tables live in the private schema (not exposed by the API).
-- The site only calls the public ctf_* functions, and every call carries the teacher password,
-- checked with bcrypt on the server. Without a valid password nothing is read or written.

create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;

create table if not exists private.ctf_teachers(
  login text primary key,
  name text not null,
  pass_hash text not null
);

create table if not exists private.ctf_students(
  id uuid primary key default gen_random_uuid(),
  class text not null,
  name text not null,
  number int,
  group_no int,
  role_no int,
  active boolean not null default true,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists ctf_students_class on private.ctf_students(class);

create table if not exists private.ctf_records(
  student_id uuid not null references private.ctf_students(id) on delete cascade,
  lesson text not null,
  rubric jsonb not null default '{}'::jsonb,
  material boolean,
  removed boolean not null default false,
  absent boolean not null default false,
  note text not null default '',
  updated_by text,
  updated_at timestamptz not null default now(),
  primary key(student_id, lesson)
);

create table if not exists private.ctf_groups(
  class text not null,
  group_no int not null,
  company text,
  business text,
  updated_at timestamptz not null default now(),
  primary key(class, group_no)
);

alter table private.ctf_teachers enable row level security;
alter table private.ctf_students enable row level security;
alter table private.ctf_records enable row level security;
alter table private.ctf_groups enable row level security;
revoke all on private.ctf_teachers, private.ctf_students, private.ctf_records, private.ctf_groups from anon, authenticated;

-- who is this password? (null when wrong)
create or replace function private.ctf_who(p_pass text) returns text
language sql stable security definer set search_path = '' as $$
  select t.name from private.ctf_teachers t
  where t.pass_hash = extensions.crypt(coalesce(p_pass,''), t.pass_hash) limit 1
$$;
revoke all on function private.ctf_who(text) from public, anon, authenticated;

create or replace function private.ctf_need(p_pass text) returns text
language plpgsql stable security definer set search_path = '' as $$
declare w text := private.ctf_who(p_pass);
begin
  if w is null then raise exception 'wrong password' using errcode = '28P01'; end if;
  return w;
end $$;
revoke all on function private.ctf_need(text) from public, anon, authenticated;

create or replace function public.ctf_login(p_pass text) returns text
language sql stable security definer set search_path = '' as $$
  select private.ctf_who(p_pass)
$$;

create or replace function public.ctf_state(p_pass text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform private.ctf_need(p_pass);
  return jsonb_build_object(
    'students', (select coalesce(jsonb_agg(to_jsonb(s) order by s.class, s.number nulls last, s.name), '[]'::jsonb) from private.ctf_students s),
    'records',  (select coalesce(jsonb_agg(to_jsonb(r)), '[]'::jsonb) from private.ctf_records r),
    'groups',   (select coalesce(jsonb_agg(to_jsonb(g)), '[]'::jsonb) from private.ctf_groups g)
  );
end $$;

-- p: {id?, class, name, number, group_no, role_no, active, notes}
create or replace function public.ctf_upsert_student(p_pass text, p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r private.ctf_students;
begin
  perform private.ctf_need(p_pass);
  insert into private.ctf_students as s (id, class, name, number, group_no, role_no, active, notes)
  values (coalesce((p->>'id')::uuid, gen_random_uuid()), p->>'class', coalesce(nullif(trim(p->>'name'),''),'New student'),
          (p->>'number')::int, (p->>'group_no')::int, (p->>'role_no')::int, coalesce((p->>'active')::boolean, true), coalesce(p->>'notes',''))
  on conflict (id) do update set
    class = excluded.class, name = excluded.name, number = excluded.number, group_no = excluded.group_no,
    role_no = excluded.role_no, active = excluded.active, notes = excluded.notes, updated_at = now()
  returning * into r;
  return to_jsonb(r);
end $$;

create or replace function public.ctf_delete_student(p_pass text, p_id uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  perform private.ctf_need(p_pass);
  delete from private.ctf_students where id = p_id;
  return found;
end $$;

-- p: {rubric, material, removed, absent, note}
create or replace function public.ctf_save_record(p_pass text, p_student uuid, p_lesson text, p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare w text := private.ctf_need(p_pass); r private.ctf_records;
begin
  insert into private.ctf_records as x (student_id, lesson, rubric, material, removed, absent, note, updated_by)
  values (p_student, p_lesson, coalesce(p->'rubric','{}'::jsonb), (p->>'material')::boolean,
          coalesce((p->>'removed')::boolean,false), coalesce((p->>'absent')::boolean,false), coalesce(p->>'note',''), w)
  on conflict (student_id, lesson) do update set
    rubric = excluded.rubric, material = excluded.material, removed = excluded.removed,
    absent = excluded.absent, note = excluded.note, updated_by = w, updated_at = now()
  returning * into r;
  return to_jsonb(r);
end $$;

create or replace function public.ctf_save_group(p_pass text, p_class text, p_group int, p_company text, p_business text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r private.ctf_groups;
begin
  perform private.ctf_need(p_pass);
  insert into private.ctf_groups as g (class, group_no, company, business) values (p_class, p_group, p_company, p_business)
  on conflict (class, group_no) do update set company = excluded.company, business = excluded.business, updated_at = now()
  returning * into r;
  return to_jsonb(r);
end $$;

-- Several students at once (import a list, auto-group, move a class). p: array of student objects
create or replace function public.ctf_bulk_students(p_pass text, p jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare e jsonb; n int := 0;
begin
  perform private.ctf_need(p_pass);
  for e in select * from jsonb_array_elements(p) loop
    perform public.ctf_upsert_student(p_pass, e);
    n := n + 1;
  end loop;
  return n;
end $$;

revoke all on function public.ctf_login(text), public.ctf_state(text), public.ctf_upsert_student(text,jsonb),
  public.ctf_delete_student(text,uuid), public.ctf_save_record(text,uuid,text,jsonb),
  public.ctf_save_group(text,text,int,text,text), public.ctf_bulk_students(text,jsonb) from public;
grant execute on function public.ctf_login(text), public.ctf_state(text), public.ctf_upsert_student(text,jsonb),
  public.ctf_delete_student(text,uuid), public.ctf_save_record(text,uuid,text,jsonb),
  public.ctf_save_group(text,text,int,text,text), public.ctf_bulk_students(text,jsonb) to anon, authenticated;
