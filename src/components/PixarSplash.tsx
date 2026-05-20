import React from 'react';
import LuxoLamp from './LuxoLamp';
import styles from './PixarSplash.module.css';

interface PixarSplashProps {
  onAnimationComplete?: () => void;
  showText?: boolean;
  duration?: number; // in seconds
}

const PixarSplash: React.FC<PixarSplashProps> = ({
  onAnimationComplete,
  showText = true,
  duration = 4,
}) => {
  React.useEffect(() => {
    if (onAnimationComplete) {
      const timer = setTimeout(onAnimationComplete, duration * 1000);
      return () => clearTimeout(timer);
    }
  }, [onAnimationComplete, duration]);

  return (
    <div className={styles.splashContainer}>
      {/* Background gradient */}
      <div className={styles.background} />

      {/* Content */}
      <div className={styles.content}>
        {/* Luxo Lamp */}
        <div className={styles.lampWrapper}>
          <LuxoLamp size="large" autoPlay={true} />
        </div>

        {/* App name or branding */}
        {showText && (
          <div className={styles.textContainer}>
            <h1 className={styles.title}>
              Your <span className={styles.highlight}>Bookings</span>
            </h1>
            <p className={styles.subtitle}>Find Your Perfect Stay</p>
          </div>
        )}
      </div>

      {/* Optional: Loading indicator */}
      <div className={styles.loadingIndicator}>
        <div className={styles.dot} />
        <div className={styles.dot} />
        <div className={styles.dot} />
      </div>
    </div>
  );
};

export default PixarSplash;
