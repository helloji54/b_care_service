-- Step 3: model name and model numbers per product (shown on the catalogue and part page).
alter table public.products
  add column if not exists model_name text,
  add column if not exists fits_text  text;
