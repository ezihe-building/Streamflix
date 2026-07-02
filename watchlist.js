import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { getMovieDetail } from '../lib/tmdb';
import MovieCard from '../components/MovieCard';
import { CATALOG } from '../lib/catalog';
import { useRouter } from 'next/router';

export default function Watchlist() {
  const [movies, setMovies] = useState([]);
  const router = useRouter();
  const playableIds = new Set(CATALOG.map((c) => String(c.tmdb_id)));

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      const { data } = await supabase.from('watchlist').select('tmdb_movie_id').eq('user_id', user.id);
      const details = await Promise.all((data || []).map((row) => getMovieDetail(row.tmdb_movie_id)));
      setMovies(details);
    }
    load();
  }, []);

  return (
    <div className="section">
      <h2>My List</h2>
      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} playable={playableIds.has(String(m.id))} />
        ))}
        {movies.length === 0 && <p style={{ color: '#a8b3d1' }}>Your list is empty.</p>}
      </div>
    </div>
  );
}
