import React, { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Toaster, toast } from 'react-hot-toast';
import ReactPaginate from 'react-paginate';
import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieModal from '../MovieModal/MovieModal';

import { fetchMovies } from '../../services/movieService';
import type { Movie } from '../../types/movie';
import styles from './App.module.css';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // Використовую useRef для відстеження, чи було вже показано сповіщення для поточного запиту
  const toastShownRef = useRef<string | null>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['movies', searchQuery, currentPage],
    queryFn: () => fetchMovies({ query: searchQuery, page: currentPage }),
    enabled: !!searchQuery,
    placeholderData: (previousData) => previousData,
  });

  useEffect(() => {
    // Якщо дані завантажено і результатів немає, а також сповіщення для цього запиту ще не показувалося
    if (
      data?.results.length === 0 &&
      searchQuery &&
      toastShownRef.current !== searchQuery
    ) {
      toast.error('No movies found for your request.');
      toastShownRef.current = searchQuery; // Зберігаю запит, для якого було показано сповіщення
    }
    // Якщо запит змінився і він більше не порожній, скидаємо реф
    if (searchQuery && toastShownRef.current !== searchQuery) {
      toastShownRef.current = null;
    }
  }, [data, searchQuery]);

  useEffect(() => {
    if (isError) {
      toast.error('Failed to fetch movies. Please try again.');
    }
  }, [isError]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = ({ selected }: { selected: number }) => {
    setCurrentPage(selected + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMovieSelect = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleModalClose = () => {
    setSelectedMovie(null);
  };

  const movies = data?.results || [];
  const totalPages = data?.total_pages || 0;
  const shouldShowPagination = totalPages > 1;

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }

    if (isError) {
      return <ErrorMessage />;
    }

    if (movies.length > 0) {
      return (
        <>
          {shouldShowPagination && (
            <ReactPaginate
              pageCount={totalPages}
              pageRangeDisplayed={5}
              marginPagesDisplayed={1}
              onPageChange={handlePageChange}
              forcePage={currentPage - 1}
              containerClassName={styles.pagination}
              activeClassName={styles.active}
              nextLabel="→"
              previousLabel="←"
              breakLabel="..."
              disabledClassName={styles.disabled}
            />
          )}
          <MovieGrid
            movies={movies}
            onSelect={handleMovieSelect}
          />
        </>
      );
    }

    return null;
  };

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={handleSearch} />
      <main className={styles.main}>{renderContent()}</main>
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={handleModalClose}
        />
      )}
      <Toaster position="top-center" />
    </div>
  );
};

export default App;
