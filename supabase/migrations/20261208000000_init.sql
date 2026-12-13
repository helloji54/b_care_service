-- B Care Service: database schema, RLS and storage policies.
-- STATUS: written for owner review. NOT applied, NOT run (no Postgres available when written).
-- Scope: no customer accounts, bookings, payments or repair tracking tables.

create extension if not exists pgcrypto;

-- ---------- helpers ----------
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------- admin roles (invite-created admins only) ----------
create table public.admin_roles (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  role       text not null check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

-- Trusted server-side check. Never rely on a hidden button in the UI.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_roles where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- catalogue ----------
create table public.brands (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name       text not null,
  logo_path  text,
  sort_order int  not null default 0,
  is_active  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.device_models (
  id          uuid primary key default gen_random_uuid(),
  brand_id    uuid not null references public.brands (id) on delete restrict,
  slug        text not null unique,
  name        text not null,
  model_codes text[] not null default '{}',   -- e.g. A2650, SM-S918B
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index device_models_brand_idx on public.device_models (brand_id);

create table public.categories (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name       text not null,
  sort_order int  not null default 0,
  is_active  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique,
  sku                 text unique,
  title               text not null,
  description         text,
  brand_id            uuid not null references public.brands (id) on delete restrict,
  category_id         uuid not null references public.categories (id) on delete restrict,
  quality_grade       text not null check (quality_grade in ('Service Pack', 'OEM Grade', 'Original Pull')),
  price_inr           numeric(10, 2) not null check (price_inr >= 0),      -- money is never a float
  warranty_value      int check (warranty_value is null or warranty_value > 0), -- null = no warranty on this product
  warranty_unit       text check (warranty_unit in ('month', 'year')),
  constraint products_warranty_pair check ((warranty_value is null) = (warranty_unit is null)),
  stock_quantity      int not null default 0 check (stock_quantity >= 0),
  low_stock_threshold int not null default 3 check (low_stock_threshold >= 0),
  stock_status        text generated always as (
    case when stock_quantity = 0 then 'out_of_stock'
         when stock_quantity <= low_stock_threshold then 'low_stock'
         else 'in_stock' end
  ) stored,
  is_published        boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index products_brand_idx    on public.products (brand_id);
create index products_category_idx on public.products (category_id);
create index products_published_idx on public.products (is_published) where is_published;

create table public.product_images (
  id           uuid primary key default gen_random_uuid(),
  product_id   uuid not null references public.products (id) on delete cascade,
  storage_path text not null,
  alt_text     text not null,
  sort_order   int  not null default 0,
  created_at   timestamptz not null default now()
);
create index product_images_product_idx on public.product_images (product_id, sort_order);

-- many-to-many: one product fits several models, one model has several parts
create table public.product_compatibility (
  product_id uuid not null references public.products (id) on delete cascade,
  model_id   uuid not null references public.device_models (id) on delete cascade,
  primary key (product_id, model_id)
);
create index product_compat_model_idx on public.product_compatibility (model_id);

-- ---------- services and content ----------
create table public.services (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  name         text not null,
  summary      text,
  availability text not null check (availability in ('in_shop', 'doorstep', 'both')),
  sort_order   int  not null default 0,
  is_published boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table public.service_areas (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique,
  notes      text,
  sort_order int  not null default 0,
  is_active  boolean not null default false,   -- only owner-approved areas go live
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id                   uuid primary key default gen_random_uuid(),
  customer_name        text not null,
  body                 text not null,
  permission_confirmed boolean not null default false,   -- written permission to publish
  is_published         boolean not null default false,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  check (not is_published or permission_confirmed)       -- cannot publish without permission
);

create table public.site_settings (
  key        text primary key,
  value      jsonb not null,
  is_public  boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.audit_log (
  id         bigint generated always as identity primary key,
  actor      uuid default auth.uid(),
  table_name text not null,
  action     text not null,
  row_id     text,
  changed_at timestamptz not null default now()
);

create or replace function public.audit_change() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.audit_log (table_name, action, row_id)
  values (tg_table_name, tg_op, coalesce((case when tg_op = 'DELETE' then old.id::text else new.id::text end), null));
  return null;
end $$;

-- updated_at triggers
create trigger brands_updated before update on public.brands for each row execute function public.set_updated_at();
create trigger device_models_updated before update on public.device_models for each row execute function public.set_updated_at();
create trigger categories_updated before update on public.categories for each row execute function public.set_updated_at();
create trigger products_updated before update on public.products for each row execute function public.set_updated_at();
create trigger services_updated before update on public.services for each row execute function public.set_updated_at();
create trigger service_areas_updated before update on public.service_areas for each row execute function public.set_updated_at();
create trigger testimonials_updated before update on public.testimonials for each row execute function public.set_updated_at();
create trigger site_settings_updated before update on public.site_settings for each row execute function public.set_updated_at();

-- audit trail for the tables that change prices, stock and public content
create trigger products_audit after insert or update or delete on public.products for each row execute function public.audit_change();
create trigger services_audit after insert or update or delete on public.services for each row execute function public.audit_change();
create trigger testimonials_audit after insert or update or delete on public.testimonials for each row execute function public.audit_change();

-- ---------- Row Level Security (every exposed table) ----------
alter table public.admin_roles           enable row level security;
alter table public.brands                enable row level security;
alter table public.device_models         enable row level security;
alter table public.categories            enable row level security;
alter table public.products              enable row level security;
alter table public.product_images        enable row level security;
alter table public.product_compatibility enable row level security;
alter table public.services              enable row level security;
alter table public.service_areas         enable row level security;
alter table public.testimonials          enable row level security;
alter table public.site_settings         enable row level security;
alter table public.audit_log             enable row level security;

-- Public: read active/published rows only. No public write policy exists, so public writes are denied.
create policy brands_public_read   on public.brands        for select using (is_active);
create policy models_public_read   on public.device_models for select using (is_active);
create policy categories_public_read on public.categories  for select using (is_active);
create policy products_public_read on public.products      for select using (is_published);
create policy images_public_read   on public.product_images for select
  using (exists (select 1 from public.products p where p.id = product_id and p.is_published));
create policy compat_public_read   on public.product_compatibility for select
  using (exists (select 1 from public.products p where p.id = product_id and p.is_published));
create policy services_public_read on public.services      for select using (is_published);
create policy areas_public_read    on public.service_areas for select using (is_active);
create policy testimonials_public_read on public.testimonials for select using (is_published and permission_confirmed);
create policy settings_public_read on public.site_settings for select using (is_public);

-- Admin: full access, decided by the database (is_admin), not by the browser.
create policy brands_admin_all    on public.brands        for all using (public.is_admin()) with check (public.is_admin());
create policy models_admin_all    on public.device_models for all using (public.is_admin()) with check (public.is_admin());
create policy categories_admin_all on public.categories  for all using (public.is_admin()) with check (public.is_admin());
create policy products_admin_all  on public.products      for all using (public.is_admin()) with check (public.is_admin());
create policy images_admin_all    on public.product_images for all using (public.is_admin()) with check (public.is_admin());
create policy compat_admin_all    on public.product_compatibility for all using (public.is_admin()) with check (public.is_admin());
create policy services_admin_all  on public.services      for all using (public.is_admin()) with check (public.is_admin());
create policy areas_admin_all     on public.service_areas for all using (public.is_admin()) with check (public.is_admin());
create policy testimonials_admin_all on public.testimonials for all using (public.is_admin()) with check (public.is_admin());
create policy settings_admin_all  on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

-- admin_roles: a signed-in admin can read their own row. Nobody can write it from the API
-- (create admins from the Supabase dashboard / SQL editor).
create policy admin_roles_self_read on public.admin_roles for select using (user_id = auth.uid());
-- audit_log: admins can read, nobody can write from the API (written by the trigger only).
create policy audit_admin_read on public.audit_log for select using (public.is_admin());

-- ---------- Storage: product images ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy product_images_public_read on storage.objects for select
  using (bucket_id = 'product-images');
create policy product_images_admin_insert on storage.objects for insert
  with check (bucket_id = 'product-images' and public.is_admin());
create policy product_images_admin_update on storage.objects for update
  using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());
create policy product_images_admin_delete on storage.objects for delete
  using (bucket_id = 'product-images' and public.is_admin());
