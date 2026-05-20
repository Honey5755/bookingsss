import React, { useState } from 'react';
import PixarSplash from './PixarSplash';
import LuxoLamp from './LuxoLamp';
import styles from './PixarDemo.module.css';

/**
 * Demo component showing how to use the Luxo Lamp and Pixar Splash components
 */
const PixarDemo: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [demoSize, setDemoSize] = useState<'small' | 'medium' | 'large'>('medium');

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <PixarSplash onAnimationComplete={handleSplashComplete} duration={4} />;
  }

  return (
    <div className={styles.demoContainer}>
      <h1>Luxo Jr. - Pixar Style Animation</h1>

      {/* Main Demo */}
      <section className={styles.section}>
        <h2>Interactive Demo</h2>
        <div className={styles.controls}>
          <button
            className={demoSize === 'small' ? styles.active : ''}
            onClick={() => setDemoSize('small')}
          >
            Small
          </button>
          <button
            className={demoSize === 'medium' ? styles.active : ''}
            onClick={() => setDemoSize('medium')}
          >
            Medium
          </button>
          <button
            className={demoSize === 'large' ? styles.active : ''}
            onClick={() => setDemoSize('large')}
          >
            Large
          </button>
          <button onClick={() => setShowSplash(true)}>Show Splash</button>
        </div>

        <div className={styles.lampDisplay}>
          <LuxoLamp size={demoSize} autoPlay={true} />
        </div>
      </section>

      {/* Usage Examples */}
      <section className={styles.section}>
        <h2>Usage Examples</h2>

        <div className={styles.codeExample}>
          <h3>1. Basic Lamp Component</h3>
          <pre>{`<LuxoLamp size="medium" autoPlay={true} />`}</pre>
        </div>

        <div className={styles.codeExample}>
          <h3>2. Splash Screen</h3>
          <pre>{`<PixarSplash 
  onAnimationComplete={() => navigate('/home')}
  showText={true}
  duration={4}
/>`}</pre>
        </div>

        <div className={styles.codeExample}>
          <h3>3. App Integration (index.tsx)</h3>
          <pre>{`import PixarSplash from './components/PixarSplash';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && (
        <PixarSplash
          onAnimationComplete={() => setIsLoading(false)}
          duration={3}
        />
      )}
      {!isLoading && <YourMainApp />}
    </>
  );
}`}</pre>
        </div>
      </section>

      {/* Props Documentation */}
      <section className={styles.section}>
        <h2>Props Documentation</h2>

        <div className={styles.propsTable}>
          <h3>LuxoLamp Props</h3>
          <table>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>size</td>
                <td>&apos;small&apos; | &apos;medium&apos; | &apos;large&apos;</td>
                <td>&apos;medium&apos;</td>
                <td>Size of the lamp</td>
              </tr>
              <tr>
                <td>autoPlay</td>
                <td>boolean</td>
                <td>true</td>
                <td>Enable/disable jumping animation</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.propsTable}>
          <h3>PixarSplash Props</h3>
          <table>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>onAnimationComplete</td>
                <td>() =&gt; void</td>
                <td>undefined</td>
                <td>Callback when animation finishes</td>
              </tr>
              <tr>
                <td>showText</td>
                <td>boolean</td>
                <td>true</td>
                <td>Show title and subtitle text</td>
              </tr>
              <tr>
                <td>duration</td>
                <td>number</td>
                <td>4</td>
                <td>Splash screen duration in seconds</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Features */}
      <section className={styles.section}>
        <h2>✨ Features</h2>
        <ul>
          <li>🎬 Pixar-inspired desk lamp animation</li>
          <li>⚡ Smooth jumping animation with arm articulation</li>
          <li>💡 Glowing light bulb effect</li>
          <li>📱 Responsive design for all screen sizes</li>
          <li>🎨 Beautiful gradient background</li>
          <li>⏱️ Configurable animation duration</li>
          <li>🔧 Customizable sizing (small, medium, large)</li>
          <li>🎯 Perfect for splash screens or app intro</li>
        </ul>
      </section>
    </div>
  );
};

export default PixarDemo;
