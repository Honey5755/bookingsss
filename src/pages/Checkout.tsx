import React from 'react';
import styles from './Checkout.module.css';

const Checkout: React.FC = () => {
  return (
    <div className={styles.checkoutPage}>
      <header className={styles.header}>
        <h1>Checkout</h1>
      </header>
      <main className={styles.content}>
        <p>Checkout page for completing your booking.</p>
      </main>
    </div>
  );
};

export default Checkout;
