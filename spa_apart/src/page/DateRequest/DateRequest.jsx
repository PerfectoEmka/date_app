import { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import styles from './DateRequest.module.css';

function DateRequest() {
  const [said, setSaid] = useState(false);
  const [noPos, setNoPos] = useState({ top: '70%', left: '60%' });

  const hearts = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 88}%`,
      duration: `${4 + Math.random() * 5}s`,
      delay: `${Math.random() * 4}s`,
      fontSize: `${1.2 + Math.random() * 1.5}rem`,
    }))
  , []);

  const runAway = () => {
    const m = 80;
    setNoPos({
      top: `${m + Math.random() * (window.innerHeight - m * 2)}px`,
      left: `${m + Math.random() * (window.innerWidth - m * 2)}px`,
    });
  };

  const handleYes = () => {
    setSaid(true);
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#ff85c2', '#ffe0f0', '#fff'],
      scalar: 1.2,
    });
    setTimeout(() =>
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.4 },
        colors: ['#ff69b4', '#ff1493', '#ff85c2', '#ffe0f0', '#fff'],
      })
    , 800);
  };

  if (said) {
    return (
      <div className={styles.page}>
        {hearts.map(h => (
          <span
            key={h.id}
            className={styles.heart}
            style={{
              left: h.left,
              animationDuration: h.duration,
              animationDelay: h.delay,
              fontSize: h.fontSize,
            }}
          >💕</span>
        ))}
        <h1 className={styles.celebrationHeading}>Yayyyy!! I knew you'd say yes! 💕🎉</h1>
        <div className={styles.gifCard}>
          <img
            src="https://media.tenor.com/FbFNlqFPkEoAAAAC/happy-dance.gif"
            alt="Happy celebration dance"
            width={260}
            style={{ borderRadius: 16 }}
            onError={e => { e.target.style.display = 'none'; }}
          />
        </div>
        <p className={styles.subText}>This is going to be amazing! 🌸</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.bearEmoji}>🐻</div>
      <h1 className={styles.heading}>Will you go on a date with me? 🥺</h1>
      <div className={styles.yesWrap}>
        <button className={styles.yesBtn} onClick={handleYes}>
          Yes! 💕
        </button>
      </div>
      <button
        className={styles.noBtn}
        style={{ top: noPos.top, left: noPos.left }}
        onMouseEnter={runAway}
        onTouchStart={runAway}
        aria-hidden="true"
        tabIndex={-1}
      >
        No 😢
      </button>
    </div>
  );
}

export default DateRequest;
