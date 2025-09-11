// MovieGrid.tsx
import React from 'react';
import type { Movie } from '../../types/movie';
import styles from './MovieGrid.module.css';
import placeholderImage from '../../assets/stich-min.jpeg';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

const MovieGrid: React.FC<MovieGridProps> = ({ movies, onSelect }) => {
  const getImageUrl = (posterPath: string | null) => {
    if (!posterPath) {
      // Використовую локальне зображення-заповнювач
      return placeholderImage;
    }
    return `https://image.tmdb.org/t/p/w500${posterPath}`;
  };

  // Виправлено: додано перевірку на наявність рейтингу, щоб уникнути помилки.
  const formatRating = (rating: number | undefined) => {
    if (typeof rating === 'number') {
      return rating.toFixed(1);
    }
    return 'N/A';
  };

  return (
    <ul className={styles.grid}>
      {movies.map((movie) => (
        <li
          key={movie.id}
          className={styles.card}
          onClick={() => onSelect(movie)}
        >
          <div className={styles.imageContainer}>
            <img
              src={getImageUrl(movie.poster_path)}
              alt={movie.title}
              className={styles.image}
              loading="lazy"
            />
            <div className={styles.rating}>
              ⭐ {formatRating(movie.vote_average)}
            </div>
          </div>

          <div className={styles.info}>
            <h3
              className={styles.title}
              title={movie.title}
            >
              {movie.title}
            </h3>
            <p className={styles.year}>
              {movie.release_date
                ? new Date(movie.release_date).getFullYear()
                : 'N/A'}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default MovieGrid;
