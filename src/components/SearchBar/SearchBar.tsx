import React from 'react';
import { toast } from 'react-hot-toast';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (query: string) => void;
  hasSearchError?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSubmit, hasSearchError }) => {
  const handleSubmit = async (formData: FormData) => {
    const query = formData.get('query') as string;

    if (!query || query.trim().length === 0) {
      toast.error('Please enter your search query.');
      return;
    }

    if (query.trim().length > 100) {
      toast.error('Search query must be less than 100 characters');
      return;
    }

    onSubmit(query.trim());
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a
          className={styles.link}
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by TMDB
        </a>

        <form
          className={styles.form}
          action={handleSubmit}
        >
          <div className={styles.inputWrapper}>
            <input
              className={`${styles.input} ${
                hasSearchError ? styles.inputError : ''
              }`}
              type="text"
              name="query"
              autoComplete="off"
              placeholder="Search movies..."
              autoFocus
            />
          </div>

          <button
            className={styles.button}
            type="submit"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  );
};

export default SearchBar;
