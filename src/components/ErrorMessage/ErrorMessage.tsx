import React from 'react';
import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  message?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message = 'Please enter your search query.',
}) => {
  return (
    <div className={styles.errorMessage}>
      <span className={styles.errorIcon}>⚠️</span>
      <span className={styles.errorText}>{message}</span>
    </div>
  );
};

export default ErrorMessage;
