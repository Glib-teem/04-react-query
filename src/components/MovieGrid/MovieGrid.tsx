import React from 'react';
import type { Movie } from '../../types/movie';
import styles from './MovieGrid.module.css';
import placeholderImage from '../../assets/stich-min.jpeg';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

const MovieGrid: React.FC<MovieGridProps> = ({ movies, onSelect }) => {
  const getImageUrl = (posterPath?: string | null) =>
    posterPath
      ? `https://image.tmdb.org/t/p/w500${posterPath}`
      : placeholderImage;

  const formatRating = (rating?: number) =>
    typeof rating === 'number' ? rating.toFixed(1) : 'N/A';

  return (
    <ul className={styles.grid}>
      {movies.map((movie) => {
        if (!movie.id) return null;

        const releaseYear =
          movie.release_date && !isNaN(new Date(movie.release_date).getTime())
            ? new Date(movie.release_date).getFullYear()
            : 'N/A';

        return (
          <li
            key={movie.id.toString()}
            className={styles.card}
            onClick={() => onSelect(movie)}
          >
            <div className={styles.imageContainer}>
              <img
                src={getImageUrl(movie.poster_path)}
                alt={movie.title ?? 'Movie poster'}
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
                title={movie.title ?? 'No title available'}
              >
                {movie.title ?? 'No title available'}
              </h3>
              <p className={styles.year}>{releaseYear}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default MovieGrid;
