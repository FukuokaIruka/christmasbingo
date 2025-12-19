import { useState, useCallback, useEffect } from 'react';
import './BingoPage.css';

const TOTAL_NUMBERS = 76;

export default function BingoPage() {
  const [calledNumbers, setCalledNumbers] = useState<Set<number>>(() => {
    const saved = localStorage.getItem('bingoCalledNumbers');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  const [currentNumber, setCurrentNumber] = useState<number | null>(() => {
    const saved = localStorage.getItem('bingoCurrentNumber');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('bingoCalledNumbers', JSON.stringify([...calledNumbers]));
  }, [calledNumbers]);

  useEffect(() => {
    localStorage.setItem('bingoCurrentNumber', JSON.stringify(currentNumber));
  }, [currentNumber]);

  const drawNumber = useCallback(() => {
    const available: number[] = [];
    for (let i = 0; i < TOTAL_NUMBERS; i++) {
      if (!calledNumbers.has(i)) {
        available.push(i);
      }
    }

    if (available.length === 0) {
      alert('🎄 All numbers have been called! 🎄');
      return;
    }

    const randomIndex = Math.floor(Math.random() * available.length);
    const newNumber = available[randomIndex];

    setCurrentNumber(newNumber);
    setCalledNumbers(prev => new Set([...prev, newNumber]));
  }, [calledNumbers]);

  // Spacebar to draw number
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault(); // Prevent page scroll
        drawNumber();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawNumber]);

  const resetGame = () => {
    if (window.confirm('⚠️ Reset the entire game?\n\nThis will clear all called numbers!')) {
      setCalledNumbers(new Set());
      setCurrentNumber(null);
      localStorage.removeItem('bingoCalledNumbers');
      localStorage.removeItem('bingoCurrentNumber');
    }
  };

  return (
    <div className="bingo-container">
      <header className="bingo-header">
        <h1>🎄 Christmas Bingo KUT v1.1 🎅</h1>
        <p className="subtitle">Numbers Called: {calledNumbers.size} / {TOTAL_NUMBERS}</p>
        <button className="reset-button" onClick={resetGame}>
          Reset
        </button>
      </header>

      <div className="bingo-content">
        <div className="left-panel">
          <div className="current-number-card">
            <h2>Current Number</h2>
            <div 
              key={currentNumber}
              className={`current-number ${currentNumber !== null ? 'active' : ''}`}
            >
              {currentNumber !== null ? currentNumber : '?'}
            </div>
          </div>

          <div className="controls">
            <button className="draw-button" onClick={drawNumber}>
              🎁 Draw Number 🎁
            </button>
            <p className="hint">or press SPACE</p>
          </div>

          <div className="recent-calls">
            <h3>Recently Called</h3>
            <div className="recent-list">
              {[...calledNumbers].reverse().slice(0, 5).map((num, idx) => (
                <span key={num} className={`recent-number ${idx === 0 ? 'latest' : ''}`}>
                  {num}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="right-panel">
          <h2>Number Board</h2>
          <div className="number-grid">
            {Array.from({ length: TOTAL_NUMBERS }, (_, i) => (
              <div
                key={i}
                className={`grid-number ${calledNumbers.has(i) ? 'called' : ''} ${
                  currentNumber === i ? 'current' : ''
                }`}
              >
                {i}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}