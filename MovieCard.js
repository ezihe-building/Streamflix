import Link from 'next/link';
import { posterUrl } from '../lib/tmdb';

export default function MovieCard({ movie, playable }) {
  return (
    <Link href={`/movie/${movie.id}`} className="movie-card">
      <div className="poster-wrap">
        <img src={posterUrl(movie.poster_path)} alt={movie.title} />
        {playable && <span className="badge">Watch Now</span>}
      </div>
      <p className="title">{movie.title}</p>
    </Link>
  );
}
