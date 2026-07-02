-- Run this in your Supabase SQL editor

create table profiles (
  id uuid references auth.users primary key,
  username text,
  is_admin boolean default false,
  created_at timestamp with time zone default now()
);

create table watchlist (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users not null,
  tmdb_movie_id text not null,
  added_at timestamp with time zone default now(),
  unique (user_id, tmdb_movie_id)
);

create table watch_progress (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users not null,
  tmdb_movie_id text not null,
  timestamp_seconds integer default 0,
  updated_at timestamp with time zone default now(),
  unique (user_id, tmdb_movie_id)
);

-- Movies you or other admins upload directly (not from the curated PD catalog file)
create table uploaded_movies (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  category text default 'movie', -- 'movie', 'anime', 'kdrama'
  poster_url text,
  video_url text not null,       -- Supabase Storage public URL
  uploaded_by uuid references auth.users,
  created_at timestamp with time zone default now()
);

alter table watchlist enable row level security;
alter table watch_progress enable row level security;
alter table uploaded_movies enable row level security;

create policy "Users manage their own watchlist"
  on watchlist for all
  using (auth.uid() = user_id);

create policy "Users manage their own progress"
  on watch_progress for all
  using (auth.uid() = user_id);

create policy "Anyone can view uploaded movies"
  on uploaded_movies for select
  using (true);

create policy "Only admins can insert movies"
  on uploaded_movies for insert
  with check (
    exists (select 1 from profiles where id = auth.uid() and is_admin = true)
  );

-- After creating your account, run this once to make yourself admin:
-- update profiles set is_admin = true where id = 'YOUR-USER-UUID-HERE';
