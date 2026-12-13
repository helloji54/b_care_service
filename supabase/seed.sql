-- DEMO DATA. DEVELOPMENT ONLY. NEVER RUN IN PRODUCTION.
-- Mirrors the demo parts shown in the UI (prices in INR are invented demo values).
insert into public.brands (slug, name, sort_order, is_active) values
  ('apple', 'Apple', 1, true), ('samsung', 'Samsung', 2, true),
  ('google-pixel', 'Google Pixel', 3, true), ('oneplus', 'OnePlus', 4, true);

insert into public.categories (slug, name, sort_order, is_active) values
  ('displays', 'Displays', 1, true), ('batteries', 'Batteries', 2, true),
  ('charging-ports', 'Charging Ports', 3, true), ('cameras', 'Cameras', 4, true);

insert into public.device_models (brand_id, slug, name, model_codes)
select b.id, v.slug, v.name, v.codes from (values
  ('apple', 'iphone-14-pro', 'iPhone 14 Pro', array['A2650','A2889','A2890']),
  ('apple', 'iphone-13', 'iPhone 13', array['A2482','A2631','A2633','A2634']),
  ('apple', 'iphone-12', 'iPhone 12', array['A2172','A2402','A2403']),
  ('samsung', 'galaxy-s23-ultra', 'Galaxy S23 Ultra', array['SM-S918B','SM-S918U']),
  ('samsung', 'galaxy-a54', 'Galaxy A54', array['SM-A546B','SM-A546E']),
  ('google-pixel', 'pixel-7-pro', 'Pixel 7 Pro', array['GP4BC','GE2AE']),
  ('oneplus', 'oneplus-11', 'OnePlus 11', array['CPH2449','CPH2451'])
) as v(brand, slug, name, codes) join public.brands b on b.slug = v.brand;

insert into public.products (slug, sku, title, brand_id, category_id, quality_grade, price_inr, stock_quantity, low_stock_threshold, is_published)
select v.slug, v.sku, v.title, b.id, c.id, v.grade, v.price, v.qty, 3, true from (values
  ('iphone-14-pro-oled-screen', 'IP14P-OLED-01', 'iPhone 14 Pro OLED Screen', 'apple', 'displays', 'OEM Grade', 12320, 10),
  ('galaxy-s23-ultra-battery', 'SAM-S23U-BAT', 'Galaxy S23 Ultra Battery', 'samsung', 'batteries', 'Service Pack', 3230, 12),
  ('pixel-7-pro-usb-c-port', 'GP7P-USBC-04', 'Pixel 7 Pro USB-C Port', 'google-pixel', 'charging-ports', 'OEM Grade', 2040, 2),
  ('iphone-13-rear-camera', 'IP13-CAM-R1', 'iPhone 13 Rear Camera', 'apple', 'cameras', 'Original Pull', 5860, 0),
  ('iphone-12-oled-display', 'IP12-OLED-02', 'iPhone 12 OLED Display', 'apple', 'displays', 'OEM Grade', 7480, 6),
  ('galaxy-a54-super-amoled', 'SAM-A54-DISP', 'Galaxy A54 Super AMOLED', 'samsung', 'displays', 'Service Pack', 7820, 8),
  ('iphone-13-battery', 'IP13-BAT-01', 'iPhone 13 Battery', 'apple', 'batteries', 'OEM Grade', 2890, 15),
  ('oneplus-11-usb-c-flex', 'OP11-USBC-01', 'OnePlus 11 USB-C Flex', 'oneplus', 'charging-ports', 'OEM Grade', 1870, 1)
) as v(slug, sku, title, brand, category, grade, price, qty)
join public.brands b on b.slug = v.brand join public.categories c on c.slug = v.category;

insert into public.product_compatibility (product_id, model_id)
select p.id, m.id from (values
  ('iphone-14-pro-oled-screen', 'iphone-14-pro'), ('galaxy-s23-ultra-battery', 'galaxy-s23-ultra'),
  ('pixel-7-pro-usb-c-port', 'pixel-7-pro'), ('iphone-13-rear-camera', 'iphone-13'),
  ('iphone-12-oled-display', 'iphone-12'), ('galaxy-a54-super-amoled', 'galaxy-a54'),
  ('iphone-13-battery', 'iphone-13'), ('oneplus-11-usb-c-flex', 'oneplus-11')
) as v(product, model)
join public.products p on p.slug = v.product join public.device_models m on m.slug = v.model;
