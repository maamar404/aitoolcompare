-- Newsletter subscribers
create table newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  profession text,
  source text,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz
);

-- Contact form submissions
create table contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Affiliate click log
create table affiliate_clicks (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  referrer text,
  user_agent text,
  created_at timestamptz not null default now()
);

-- Indexes
create index on newsletter_subscribers (created_at desc);
create index on affiliate_clicks (slug, created_at desc);

-- Enable RLS — service role bypasses RLS automatically; anon role has no policies so cannot read/write
alter table newsletter_subscribers enable row level security;
alter table contact_submissions enable row level security;
alter table affiliate_clicks enable row level security;
