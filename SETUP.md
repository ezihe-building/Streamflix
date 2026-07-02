# StreamFlix 2026 — Setup Guide

## What this is
A real, working movie site: TMDB-powered browsing/search, Supabase auth + watchlist,
and full playback of a curated set of verified public domain movies (~5 to start,
easy to expand toward 300-500). Includes an admin upload page so you can keep adding
new titles (movies, anime, K-dramas) that YOU have the rights to.

## 1. Install dependencies
Run in the project folder:
    npm install

## 2. Set up Supabase (free tier is fine)
1. Go to supabase.com, create a new project
2. In SQL Editor, paste and run everything in `supabase/schema.sql`
3. In Storage, create a new PUBLIC bucket named `movies`
4. In Project Settings > API, copy your Project URL and anon public key

## 3. Set up environment variables
Copy `.env.example` to `.env.local` and fill in:
- NEXT_PUBLIC_TMDB_API_KEY (your TMDB key)
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY

IMPORTANT: never commit `.env.local` to GitHub. Add it to .gitignore.

## 4. Make yourself an admin (so you can upload movies)
1. Sign up for an account on your own site (once running)
2. In Supabase SQL Editor, run:
    update profiles set is_admin = true where id = 'YOUR-USER-UUID';
   (find your UUID in Supabase > Authentication > Users)
3. Also insert your profile row if it wasn't auto-created:
    insert into profiles (id, is_admin) values ('YOUR-USER-UUID', true)
    on conflict (id) do update set is_admin = true;

## 5. Run locally
    npm run dev
Visit http://localhost:3000

## 6. Verify the curated catalog before launch
lib/catalog.js contains ~5 starter titles with Archive.org identifiers.
Before relying on any of them, open the archive.org URL in a browser and
confirm the file plays — some identifiers on Archive.org shift over time.
To add more verified public domain titles, follow the same pattern in that file.

## 7. Deploy
This is a standard Next.js app — deploys cleanly to Vercel (free tier), Netlify,
or your own server. Push to GitHub, then import the repo on vercel.com.

## Legal reminder
- The curated catalog (lib/catalog.js) should only ever contain verified
  public domain or licensed content.
- The admin upload feature lets you add more titles later, but the same rule
  applies to everything uploaded through it — you're legally responsible for
  what's hosted on your platform.
- "Live matches" and "live news" as literal video streams of copyrighted
  broadcasts are not included here for the same reason. Consider a sports
  data API (scores/stats) or legitimate embeddable news players instead.
