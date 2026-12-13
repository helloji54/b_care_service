# Database (Supabase) - for owner review

Status: **written, not applied, not run** (no Postgres was available where it was written).
Do not apply to production before review and a backup.

## ER diagram
```mermaid
erDiagram
  brands ||--o{ device_models : has
  brands ||--o{ products : makes
  categories ||--o{ products : groups
  products ||--o{ product_images : has
  products ||--o{ product_compatibility : fits
  device_models ||--o{ product_compatibility : "fitted by"
  auth_users ||--o| admin_roles : "is admin"
```
Also: `services`, `service_areas`, `testimonials`, `site_settings`, `audit_log` (standalone).

## Rules built in
- Money is `numeric(10,2)`, never float. Stock cannot go below 0. `stock_status` is derived from quantity and threshold.
- Compatibility is many-to-many (`product_compatibility`).
- A testimonial cannot be published without `permission_confirmed`.
- Warranty is per product: `warranty_value` + `warranty_unit` (month/year). Both empty = no warranty shown.

## Access matrix (RLS enabled on every table)
| Who | Read | Write |
|---|---|---|
| Public (anon) | only active/published rows, `is_public` settings | none |
| Admin (`admin_roles` row) | everything | everything (checked by `is_admin()` in the database) |
| `admin_roles` | own row | nobody from the API (create admins in the dashboard) |
| `audit_log` | admins | trigger only |
| Storage `product-images` | public read | admin only, 2 MB, jpeg/png/webp |

## How to apply (after approval)
1. Create a Supabase project. Put its URL and anon key in `.env.local` (never in git, never in chat).
2. Run `supabase/migrations/20261208000000_init.sql` in the SQL editor.
3. Development database only: run `supabase/seed.sql`. Never seed demo data into production.
4. Create the admin user (Authentication > Add user, invite only), then run:
   `insert into public.admin_roles (user_id, role) values ('<that user id>', 'owner');`
5. Tests to run: anonymous read of an unpublished product (must return nothing), anonymous insert (must fail),
   non-admin signed-in write (must fail), admin write (must work), storage upload as non-admin (must fail).
