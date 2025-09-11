import React from 'react';
import {
  Formik,
  Form,
  Field,
  ErrorMessage as FormikError,
  type FormikHelpers,
} from 'formik';
import * as Yup from 'yup';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (query: string) => void;
  hasSearchError?: boolean;
}

interface SearchFormValues {
  query: string;
}

const validationSchema = Yup.object({
  query: Yup.string()
    .trim()
    .min(1, 'Please enter your search query')
    .max(100, 'Search query must be less than 100 characters')
    .required('Please enter your search query'),
});

const SearchBar: React.FC<SearchBarProps> = ({ onSubmit, hasSearchError }) => {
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
          {({ isSubmitting, touched, errors }) => (
            <Form className={styles.form}>
              <div className={styles.inputWrapper}>
                <Field
                  className={`${styles.input} ${
                    (touched.query && errors.query) || hasSearchError
                      ? styles.inputError
                      : ''
                  }`}
                  type="text"
                  name="query"
                  autoComplete="off"
                  placeholder="Search movies..."
                  autoFocus
                />
                <FormikError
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
