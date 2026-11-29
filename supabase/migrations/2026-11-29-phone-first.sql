-- 2026-11-29: phone-first project model.
-- The project's images live in public.projects.screenshots (jsonb), which already holds every key the
-- site now uses, so no new image columns are needed. This migration makes sure the columns exist on an
-- older database, allows projects with no challenge/result (Al Mosaad, Bahary), enforces a single featured
-- project, and documents the image keys. Safe to run more than once.

alter table public.projects add column if not exists screenshots jsonb not null default '{}';
alter table public.projects add column if not exists published boolean not null default true;
alter table public.projects add column if not exists featured boolean not null default false;
alter table public.projects add column if not exists sort_order integer not null default 0;
alter table public.projects add column if not exists metric jsonb;
alter table public.projects add column if not exists highlight jsonb;
alter table public.projects add column if not exists challenge jsonb;
alter table public.projects add column if not exists result jsonb;
alter table public.projects alter column challenge drop not null;
alter table public.projects alter column result drop not null;

-- One project can hold the wide "featured" slot. Keep the first featured one if there are several.
with keep as (
  select id from public.projects where featured order by sort_order, id limit 1
)
update public.projects set featured = false where featured and id not in (select id from keep);
create unique index if not exists projects_one_featured_idx on public.projects (featured) where featured;

comment on column public.projects.screenshots is
  'Image keys the site reads: mobileFull (full-height phone capture, ~600px wide), mobileGallery (list of more full-height phone captures), desktop, mobile, desktopSecondary, mobileSecondary. A value is a bundled file name or a full https URL.';
