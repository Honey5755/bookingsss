import React from 'react';
import { useParams } from 'react-router-dom';
import styles from './PropertyDetail.module.css';

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className={styles.propertyPage}>
      <header className={styles.header}>
        <h1>Property Details</h1>
      </header>
      <main className={styles.content}>
        <p>Details for property {id} will be displayed here.</p>
      </main>
    </div>
  );
};

export default PropertyDetail;
