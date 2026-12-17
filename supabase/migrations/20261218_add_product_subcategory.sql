-- Add optional product subcategory support.
-- Safe for existing rows: all existing products receive NULL.
alter table public.products
add column if not exists subcategory text;

create index if not exists products_subcategory_idx
on public.products (subcategory);
