import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { getMovieDetail, posterUrl } from '../../lib/tmdb';
import { getCatalogEntryByTmdbId } from '../../lib/catalog';
import { supabase } from '../../lib/supabaseClient';

export default function MovieDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [movie, setMovie] = useState(null);
  const catalogEntry = id ? getCatalogEntryByTmdbId(id) : null;

  useEffect(() => {
    if (id) getMovieDetail(id).then(setMovie).catch(() => setMovie(null));
  }, [id]);

  async function addToWatchlist() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/login');
      return;
    }
    await supabase.from('watchlist').insert({ user_id: user.id, tmdb_movie_id: id });
    alert('Added to your watchlist');
  }

  if (!movie) return <div className="section">Loading...</div>;

  return (
    <div className="section" style={{ display: 'flex', gap: 30 }}>
      <img src={posterUrl(movie.poster_path)} alt={movie.title} style={{ width: 260, borderRadius: 8 }} />
      <div>
        <h1>{movie.title} ({movie.release_date?.slice(0, 4)})</h1>
        <p style={{ margin: '16px 0', color: '#a8b3d1', maxWidth: 600 }}>{movie.overview}</p>
        <div style={{ display: 'flex', gap: 12 }}>
          {catalogEntry ? (
            <Link href={`/watch/${id}`}><button className="btn-primary">▶ Watch Full Movie</button></Link>
          ) : (
            <button className="btn-primary" disabled style={{ opacity: 0.5 }}>Not available to stream</button>
          )}
          <button onClick={addToWatchlist} style={{ background: 'transparent', border: '1px solid #3b82f6', color: '#fff', padding: '12px 24px', borderRadius: 6 }}>
            + My List
          </button>
        </div>
      </div>
    </div>
  );
}
