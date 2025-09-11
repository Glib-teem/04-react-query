import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import type { FormikHelpers } from 'formik';
import * as Yup from 'yup';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

interface SearchFormValues {
  query: string;
}

const validationSchema = Yup.object({
  query: Yup.string()
    .trim()
    .min(2, 'Search query must be at least 2 characters long')
    .max(100, 'Search query must be less than 100 characters')
    .required('Please enter your search query'),
});

const SearchBar: React.FC<SearchBarProps> = ({ onSubmit }) => {
  const handleSubmit = (
    values: SearchFormValues,
    { setSubmitting }: FormikHelpers<SearchFormValues>
  ) => {
    onSubmit(values.query.trim());
    setSubmitting(false);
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

        <Formik
          initialValues={{ query: '' }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className={styles.form}>
              <div className={styles.inputWrapper}>
                <Field
                  className={styles.input}
                  type="text"
                  name="query"
                  autoComplete="off"
                  placeholder="Search movies..."
                  autoFocus
                />
                <ErrorMessage
                  name="query"
                  component="div"
                  className={styles.error}
                />
              </div>

              <button
                className={styles.button}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Searching...' : 'Search'}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </header>
  );
};

export default SearchBar;
