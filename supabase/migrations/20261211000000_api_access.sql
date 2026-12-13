-- Step 2: API access, image delete policy and starter data.
-- Needed because the project was created with "Grant API access to new tables automatically" OFF.
-- Row Level Security (from the first migration) still decides who can read or write which row.

grant usage on schema public to anon, authenticated;

-- Visitors: read only (RLS limits this to published/active rows).
grant select on
  public.brands, public.device_models, public.categories, public.products,
  public.product_images, public.product_compatibility, public.services,
  public.service_areas, public.testimonials, public.site_settings
to anon;

-- Signed-in admin: full access (RLS checks is_admin()).
grant select, insert, update, delete on
  public.brands, public.device_models, public.categories, public.products,
  public.product_images, public.product_compatibility, public.services,
  public.service_areas, public.testimonials, public.site_settings
to authenticated;
grant select on public.admin_roles, public.audit_log to authenticated;

-- Admin can delete images from storage.
create policy product_images_admin_delete on storage.objects for delete
  using (bucket_id = 'product-images' and public.is_admin());

-- Real starter lists (not demo products).
insert into public.categories (slug, name, sort_order) values
  ('displays', 'Displays', 1), ('batteries', 'Batteries', 2),
  ('charging-ports', 'Charging Ports', 3), ('cameras', 'Cameras', 4)
on conflict (slug) do nothing;

insert into public.brands (slug, name, sort_order) values
  ('apple', 'Apple', 1), ('samsung', 'Samsung', 2), ('xiaomi', 'Xiaomi', 3),
  ('vivo', 'Vivo', 4), ('oppo', 'Oppo', 5), ('realme', 'Realme', 6),
  ('oneplus', 'OnePlus', 7), ('google-pixel', 'Google Pixel', 8)
on conflict (slug) do nothing;
