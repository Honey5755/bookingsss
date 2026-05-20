import React from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './Bookings.module.css';

const Bookings: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className={styles.bookingsPage}>
      <header className={styles.header}>
        <h1>My Bookings</h1>
        <div className={styles.userInfo}>
          <span>Welcome, {user?.name || user?.email}!</span>
          <button onClick={logout} className={styles.logoutButton}>
            Logout
          </button>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.emptyState}>
          <p>📅 You don't have any bookings yet.</p>
          <p>Start exploring properties and book your next stay!</p>
        </div>
      </main>
    </div>
  );
};

export default Bookings;
