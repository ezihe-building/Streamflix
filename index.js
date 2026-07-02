import { useEffect, useState } from 'react';
import { getPopular, backdropUrl } from '../lib/tmdb';
import { CATALOG } from '../lib/catalog';
import MovieCard from '../components/MovieCard';
import Link from 'next/link';

export default function Home() {
  const [popular, setPopular] = useState([]);
  const [featured, setFeatured] = useState(null);
  const playableIds = new Set(CATALOG.map((c) => String(c.tmdb_id)));

  useEffect(() => {
    getPopular().then((data) => {
      setPopular(data.results || []);
      setFeatured(data.results?.[0]);
    });
  }, []);

  return (
    <div>
      {featured && (
        <div className="hero" style={{ backgroundImage: `url(${backdropUrl(featured.backdrop_path)})` }}>
          <div className="hero-content">
            <h1>{featured.title}</h1>
            <p>{featured.overview?.slice(0, 160)}...</p>
            <Link href={`/movie/${featured.id}`}>
              <button className="btn-primary">More Info</button>
            </Link>
          </div>
        </div>
      )}

      <div className="section">
        <h2>Watch Now — Full Movies Available</h2>
        <div className="grid">
          {CATALOG.filter((c) => c.tmdb_id).map((c) => (
            <MovieCard
              key={c.tmdb_id}
              movie={{ id: c.tmdb_id, title: c.title, poster_path: null }}
              playable
            />
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Popular</h2>
        <div className="grid">
          {popular.map((m) => (
            <MovieCard key={m.id} movie={m} playable={playableIds.has(String(m.id))} />
          ))}
        </div>
      </div>
    </div>
  );
}
