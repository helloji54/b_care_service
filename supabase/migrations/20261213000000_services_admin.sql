-- Step 4: repair services managed from the admin panel.
alter table public.services
  add column if not exists typical_time text,
  add column if not exists image_path   text;  -- storage path, or "local:<photo id>" for photos shipped with the site

-- Today's six repair services (same text the site already showed). Edit or delete them in the admin panel.
insert into public.services (slug, name, summary, availability, typical_time, image_path, sort_order, is_published) values
  ('screen-glass-replacement', 'Screen & Glass Replacement', 'Fixes cracked glass, dead touch zones, flickering OLED panels, or vertical display lines. Includes frame seal check.', 'both', '45-60 min', 'local:screen-repair', 1, true),
  ('battery-replacement', 'Battery Replacement', 'Resolves rapid drain, swollen cells, overheating, or unexpected shutdowns at 20% to 30% charge.', 'both', '30-45 min', 'local:battery-repair', 2, true),
  ('charging-port-repair', 'Charging Port Repair', 'Fixes loose USB-C or Lightning cables, intermittent charging, or failed PC data connection. Includes lint check first.', 'both', '45 min', 'local:charging-port-repair', 3, true),
  ('liquid-damage-diagnostics', 'Liquid Damage Diagnostics', 'Ultrasonic motherboard cleaning, corrosion removal, and short-circuit isolation on our workshop bench.', 'in_shop', '24-48 hrs', null, 4, true),
  ('camera-lens-replacement', 'Camera & Lens Replacement', 'Replaces shattered rear camera lens glass, shaking OIS sensors, or modules showing a black viewfinder.', 'both', '45 min', null, 5, true),
  ('back-glass-housing', 'Back Glass & Housing', 'Laser-assisted back glass removal and frame alignment with fresh water-resistant adhesive seals.', 'in_shop', '2-3 hrs', null, 6, true)
on conflict (slug) do nothing;
