import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getPopular, searchMovies } from '../lib/tmdb';
import { CATALOG } from '../lib/catalog';
import MovieCard from '../components/MovieCard';

export default function Browse() {
  const router = useRouter();
  const { category } = router.query;
  const [results, setResults] = useState([]);
  const [query, setQuery] = useState('');
  const playableIds = new Set(CATALOG.map((c) => String(c.tmdb_id)));

  useEffect(() => {
    if (category === 'anime') {
      // Show only the curated playable anime catalog (real PD titles)
      setResults(
        CATALOG.filter((c) => c.category === 'anime').map((c) => ({
          id: c.tmdb_id || c.archive_id,
          title: c.title,
          poster_path: null,
        }))
      );
    } else {
      getPopular().then((data) => setResults(data.results || []));
    }
  }, [category]);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    const data = await searchMovies(query);
    setResults(data.results || []);
  }

  return (
    <div className="section">
      <form onSubmit={handleSearch} style={{ marginBottom: 20 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          style={{ padding: 10, width: 300, borderRadius: 6, border: '1px solid #1e2a4a', background: '#0a0f1f', color: '#fff' }}
        />
      </form>
      <h2>{category === 'anime' ? 'Anime' : 'Browse'}</h2>
      <div className="grid">
        {results.map((m) => (
          <MovieCard key={m.id} movie={m} playable={playableIds.has(String(m.id))} />
        ))}
      </div>
    </div>
  );
}
