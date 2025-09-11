import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Movie } from '../../types/movie';
import styles from './MovieModal.module.css';
import placeholderImage from '../../assets/stich-min.jpeg';

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

const MovieModal: React.FC<MovieModalProps> = ({ movie, onClose }) => {
  useEffect(() => {
    const handleEscapePress = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscapePress);

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscapePress);
    };
  }, [onClose]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const getBackdropUrl = (backdropPath: string | null) => {
    if (!backdropPath) {
      return placeholderImage;
    }
    return `https://image.tmdb.org/t/p/original${backdropPath}`;
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';

    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'N/A';
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatRating = (rating?: number) => {
    if (typeof rating === 'number') {
      return `${rating.toFixed(1)}/10`;
    }
    return 'N/A';
  };

  return createPortal(
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={handleBackdropClick}
    >
      <div className={styles.modal}>
        <button
          className={styles.closeButton}
          aria-label="Close modal"
          onClick={onClose}
        >
          ×
        </button>

        <div className={styles.imageContainer}>
          <img
            src={getBackdropUrl(movie.backdrop_path)}
            alt={movie.title ?? 'Movie backdrop'}
            className={styles.image}
          />
          <div className={styles.imageOverlay}></div>
        </div>

        <div className={styles.content}>
          <h2
            id="modal-title"
            className={styles.title}
          >
            {movie.title ?? 'No title available'}
          </h2>

          {movie.overview && (
            <p className={styles.overview}>{movie.overview}</p>
          )}

          <div className={styles.details}>
            <div className={styles.detailItem}>
              <strong>Release Date:</strong> {formatDate(movie.release_date)}
            </div>

            <div className={styles.detailItem}>
              <strong>Rating:</strong>
              <span className={styles.rating}>
                ⭐ {formatRating(movie.vote_average)}
              </span>
            </div>

            {typeof movie.vote_count === 'number' && movie.vote_count > 0 && (
              <div className={styles.detailItem}>
                <strong>Vote Count:</strong> {movie.vote_count.toLocaleString()}
              </div>
            )}

            <div className={styles.detailItem}>
              <strong>Language:</strong> {movie.original_language.toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default MovieModal;
