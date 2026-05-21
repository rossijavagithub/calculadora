import { useEffect, useRef } from 'react';

const Button = ({ children, onClick, className = '', type = 'number' }) => {
  const buttonRef = useRef(null);

  const playSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(
        type === 'operator' ? 800 : type === 'equal' ? 1200 : 600, 
        audioContext.currentTime
      );
      gain.gain.value = 0.15;

      const filter = audioContext.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1200;

      oscillator.connect(filter);
      filter.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start();
      setTimeout(() => {
        oscillator.stop();
      }, 60);
    } catch (e) {
      console.log('Sound enabled');
    }
  };

  const handleClick = () => {
    playSound();
    onClick();
  };

  return (
    <button 
      ref={buttonRef}
      className={`calc-button ${className}`}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};

export default Button;