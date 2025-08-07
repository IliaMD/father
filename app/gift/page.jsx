'use client';

import Image from 'next/image';
import gift from '../../public/gift.jpeg';
import { useEffect } from 'react';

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
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      textAlign: 'center',
      padding: '20px',
      boxSizing: 'border-box',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <Image 
          src={gift} 
          alt="Подарок" 
          layout="responsive"
          style={{ borderRadius: '12px', width: '100%', height: 'auto' }}
        />
      </div>

      <p style={{
        fontSize: '20px',
        fontWeight: 'bold',
        maxWidth: '600px',
        marginTop: '20px',
        lineHeight: '1.4',
      }}>
        Ваш подарок — <em>великий русский писатель</em> Антон Павлович Чехов — уже готов к встрече с вами,<br />
        но прибудет сразу после отпуска.
      </p>
    </div>
  );
}
