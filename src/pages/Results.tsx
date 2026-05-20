import React from 'react';
import styles from './Results.module.css';

const Results: React.FC = () => {
  return (
    <div className={styles.resultsPage}>
      <header className={styles.header}>
        <h1>Search Results</h1>
      </header>
      <main className={styles.content}>
        <p>Property search results will be displayed here.</p>
      </main>
    </div>
  );
};

export default Results;
