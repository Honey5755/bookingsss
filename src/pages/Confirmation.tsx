import React from 'react';
import styles from './Confirmation.module.css';

const Confirmation: React.FC = () => {
  return (
    <div className={styles.confirmationPage}>
      <header className={styles.header}>
        <h1>Booking Confirmation</h1>
      </header>
      <main className={styles.content}>
        <p>Your booking confirmation will be displayed here.</p>
      </main>
    </div>
  );
};

export default Confirmation;
