begin;

create table public.bookings (
  id uuid primary key,
  created_at timestamptz not null default now(),
  service text not null check (service in (
    'No-Start & Battery', 'Tire, Fuel & Lockout', 'OBD-II Diagnostics',
    'Electrical & Cooling', 'Oil, Filters & Fluids', 'Brakes & Rotation',
    'Small Fleet Care', 'Pre-Purchase Check'
  )),
  car text not null check (length(trim(car)) between 1 and 160),
  issue text not null check (length(trim(issue)) between 1 and 2000),
  customer_name text not null check (length(trim(customer_name)) between 1 and 120),
  phone text not null check (length(trim(phone)) between 5 and 40),
  location text not null check (length(trim(location)) between 1 and 500),
  requested_date date,
  time_slot text not null check (time_slot in ('ASAP (< 45m)', '09:00', '11:00', '14:00', '16:30', '19:00'))
);

alter table public.bookings enable row level security;
revoke all on public.bookings from public, anon, authenticated;

create function public.submit_booking(
  request_id uuid, service text, car text, issue text, customer_name text,
  phone text, location text, requested_date date, time_slot text
) returns void
language sql security definer set search_path = ''
as $$
  insert into public.bookings
    (id, service, car, issue, customer_name, phone, location, requested_date, time_slot)
  values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
  on conflict (id) do nothing;
$$;

revoke all on function public.submit_booking(uuid,text,text,text,text,text,text,date,text) from public;
grant execute on function public.submit_booking(uuid,text,text,text,text,text,text,date,text) to anon, authenticated;
commit;
