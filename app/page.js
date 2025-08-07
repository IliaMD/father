'use client';

import Image from "next/image";
import father from '../public/father.jpeg';
import me from '../public/me.jpeg';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const handleClick = () => {
    router.push('/gift');
  };

  return (
    <div style={{
      backgroundColor: 'burlywood',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px'
    }}>
      <div style={{
        backgroundColor: '#fff8dc',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        padding: '40px',
        maxWidth: '900px',
        width: '100%',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '32px',
          marginBottom: '20px',
          color: 'darkblue'
        }}>
          Поздравительная открытка
        </h1>

        <p style={{
          fontSize: '20px',
          lineHeight: '1.6',
          marginBottom: '30px',
          color: '#333'
        }}>
          Папа, поздравляю тебя с Днём Рождения! Желаю крепкого здоровья, счастья, вдохновения и радости каждый день. 
          Пусть каждый момент жизни будет наполнен любовью, теплом и удачей. 
          Ты — лучший папа, и я горжусь тобой!
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}>
          <div>
            <Image src={me} width={300} height={400} alt="Я" style={{ borderRadius: '8px' }} />
          </div>

          <div>
            <Image src={father} width={300} height={400} alt="Папа" style={{ borderRadius: '8px' }} />
          </div>
        </div>

        <button
          onClick={handleClick}
          style={{
            padding: '12px 24px',
            fontSize: '18px',
            backgroundColor: 'darkblue',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#001f4d')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'darkblue')}
        >
          Получить подарок
        </button>

        <p style={{ marginTop: '20px', fontStyle: 'italic', color: '#333' }}>С любовью, твой сын Илья ❤️</p>
      </div>
    </div>
  );
}
