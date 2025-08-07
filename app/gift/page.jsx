'use client';

import Image from 'next/image';
import gift from '../../public/gift.jpeg';
import { useEffect } from 'react';

// Вставим Canvas Confetti
export default function Gift() {
  useEffect(() => {
    import('canvas-confetti').then((confetti) => {
      const duration = 5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        confetti.default({
          ...defaults,
          particleCount: 5,
          origin: { x: Math.random(), y: Math.random() - 0.2 }
        });
      }, 250);
    });
  }, []);

  return (
    <div style={{
      backgroundColor: 'burlywood',
      height: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      textAlign: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <Image 
        src={gift} 
        alt="Подарок" 
        width={420}
        height={'auto'}
        style={{ marginBottom: '20px', borderRadius: '12px' }}
      />

      <p style={{ fontSize: '24px', fontWeight: 'bold', maxWidth: '600px' }}>
        Ваш подарок — <em>великий русский писатель</em> Антон Павлович Чехов — уже готов к встрече с вами,<br />
        но прибудет сразу после отпуска.
      </p>
    </div>
  );
}
