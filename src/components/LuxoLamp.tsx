import React from 'react';
import styles from './LuxoLamp.module.css';

interface LuxoLampProps {
  size?: 'small' | 'medium' | 'large';
  autoPlay?: boolean;
}

const LuxoLamp: React.FC<LuxoLampProps> = ({ size = 'medium', autoPlay = true }) => {
  return (
    <div className={`${styles.lampContainer} ${styles[size]} ${autoPlay ? styles.animate : ''}`}>
      {/* Base */}
      <svg viewBox="0 0 200 300" className={styles.lampSvg}>
        {/* Stand/Base */}
        <ellipse cx="100" cy="280" rx="35" ry="12" fill="#2c2c2c" />
        <rect x="90" y="240" width="20" height="40" fill="#3a3a3a" rx="3" />

        {/* Pole - segmented for articulation effect */}
        <g className={styles.pole}>
          <rect x="92" y="200" width="16" height="40" fill="#404040" rx="4" />
          <ellipse cx="100" cy="200" rx="10" ry="6" fill="#4a4a4a" />
        </g>

        {/* Lower Arm */}
        <g className={styles.lowerArm} style={{ transformOrigin: '100px 200px' }}>
          <rect x="70" y="180" width="60" height="14" fill="#4a4a4a" rx="7" />
          <circle cx="130" cy="187" r="8" fill="#5a5a5a" />
        </g>

        {/* Upper Arm/Head connector */}
        <g className={styles.upperArm} style={{ transformOrigin: '130px 187px' }}>
          <rect x="125" y="140" width="50" height="12" fill="#555555" rx="6" />
          <circle cx="125" cy="146" r="7" fill="#6a6a6a" />
        </g>

        {/* Lamp Head - Main body */}
        <g className={styles.lampHead} style={{ transformOrigin: '175px 140px' }}>
          {/* Shade outer */}
          <ellipse cx="175" cy="140" rx="28" ry="32" fill="#e8c547" opacity="0.95" />
          <ellipse cx="175" cy="140" rx="26" ry="30" fill="#f4d968" opacity="0.8" />

          {/* Shade reflection */}
          <ellipse cx="165" cy="125" rx="12" ry="15" fill="#fffacd" opacity="0.6" />

          {/* Light bulb inside */}
          <circle cx="175" cy="145" r="8" fill="#ffeb3b" opacity="0.9" />
          <circle cx="175" cy="145" r="6" fill="#ffff99" opacity="0.7" />
        </g>

        {/* Glow effect */}
        <g className={styles.glow} opacity="0.4">
          <ellipse cx="175" cy="145" rx="45" ry="50" fill="#ffeb3b" />
        </g>
      </svg>
    </div>
  );
};

export default LuxoLamp;
