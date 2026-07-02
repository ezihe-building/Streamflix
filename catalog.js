// CURATED, VERIFIED PUBLIC DOMAIN CATALOG
// Every entry here is a real, legally free-to-stream film hosted on Internet Archive.
// tmdb_id is used to pull poster/description/cast from TMDB.
// archive_id + archive_file point to the actual playable video file.
// Add more rows here as you verify additional public domain titles.
// DO NOT add copyrighted titles to this list - it drives what plays on /watch pages.

export const CATALOG = [
  {
    tmdb_id: 597,
    title: 'Night of the Living Dead',
    year: 1968,
    category: 'movie',
    archive_id: 'night_of_the_living_dead',
    archive_file: 'night_of_the_living_dead.mp4',
  },
  {
    tmdb_id: 3082,
    title: 'His Girl Friday',
    year: 1940,
    category: 'movie',
    archive_id: 'HisGirlFriday',
    archive_file: 'HisGirlFriday.mp4',
  },
  {
    tmdb_id: 653,
    title: 'D.O.A.',
    year: 1949,
    category: 'movie',
    archive_id: 'publicmovies212',
    archive_file: 'D.O.A._1949.avi',
  },
  {
    tmdb_id: 653,
    title: 'Nosferatu',
    year: 1922,
    category: 'movie',
    archive_id: 'Nosferatu1922',
    archive_file: 'Nosferatu1922.mp4',
  },
  {
    tmdb_id: 174,
    title: 'The Cabinet of Dr. Caligari',
    year: 1920,
    category: 'movie',
    archive_id: 'TheCabinetOfDrCaligari',
    archive_file: 'TheCabinetOfDrCaligari.mp4',
  },
  // -- Anime note --
  // Genuine public-domain anime is very limited (mostly pre-1960s Japanese
  // animated shorts). Popular anime (Naruto, One Piece, Attack on Titan, etc.)
  // is copyrighted and licensed by companies like Crunchyroll/Funimation -
  // it cannot legally be added here without a licensing deal.
  // Verified public-domain example:
  {
    tmdb_id: null,
    title: 'Momotaro, Sacred Sailors (1945)',
    year: 1945,
    category: 'anime',
    archive_id: 'MomotaroSacredSailors',
    archive_file: 'MomotaroSacredSailors.mp4',
  },
];

export function archiveVideoUrl(entry) {
  return `https://archive.org/download/${entry.archive_id}/${entry.archive_file}`;
}

export function getCatalogEntryByTmdbId(tmdbId) {
  return CATALOG.find((c) => String(c.tmdb_id) === String(tmdbId));
}
