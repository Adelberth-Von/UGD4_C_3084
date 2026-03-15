'use client';
import React, { useState, useEffect, useRef } from 'react';
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
import { GiCardJoker } from 'react-icons/gi';
import { FaSmile, FaMeh, FaSkull } from 'react-icons/fa';
import {
  FaAppleAlt, FaLemon, FaHeart, FaStar,
  FaBolt, FaLeaf, FaFire, FaGem
} from 'react-icons/fa';

const ALL_ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon,    color: '#eab308' },
  { icon: FaHeart,    color: '#ec4899' },
  { icon: FaStar,     color: '#f97316' },
  { icon: FaBolt,     color: '#facc15' },
  { icon: FaLeaf,     color: '#22c55e' },
  { icon: FaFire,     color: '#f43f5e' },
  { icon: FaGem,      color: '#a78bfa' },
];

const DIFFICULTY_CONFIG = {
  easy:   { label: 'Easy',   pairs: 4, icon: FaSmile },
  medium: { label: 'Medium', pairs: 6, icon: FaMeh   },
  hard:   { label: 'Hard',   pairs: 8, icon: FaSkull },
};

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = (pairs) => {
  const selected = ALL_ICONS.slice(0, pairs);
  const paired = selected.flatMap((item, index) => [
    { id: index * 2,     icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
  ]);
  return shuffleArray(paired);
};

export default function Home() {
  const [difficulty, setDifficulty]     = useState('easy');
  const [cards, setCards]               = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves]               = useState(0);
  const [seconds, setSeconds]           = useState(0);
  const [timerActive, setTimerActive]   = useState(false);
  const timerRef = useRef(null);

  const totalPairs = DIFFICULTY_CONFIG[difficulty].pairs;

  useEffect(() => { startNewGame(difficulty); }, [difficulty]);

  useEffect(() => {
    if (timerActive) {
      timerRef.current = setInterval(() => setSeconds(prev => prev + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [timerActive]);

  useEffect(() => {
    if (flippedCards.length === 1 && !timerActive && seconds === 0) {
      setTimerActive(true);
    }
  }, [flippedCards]);

  useEffect(() => {
    if (matchedCards.length === totalPairs * 2 && totalPairs > 0) {
      setTimerActive(false);
    }
  }, [matchedCards, totalPairs]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard  = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);
      setMoves(prev => prev + 1);
      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const timer = setTimeout(() => setFlippedCards([]), 800);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const startNewGame = (diff) => {
    const pairs = DIFFICULTY_CONFIG[diff].pairs;
    setCards(createCards(pairs));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setSeconds(0);
    setTimerActive(false);
    clearInterval(timerRef.current);
  };

  const resetGame = () => startNewGame(difficulty);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-950 animate-gradient p-4 relative overflow-hidden">

      {/* Background blobs - slate + hint cyan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-900/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-slate-700/20 rounded-full blur-3xl"></div>
        <div className="absolute top-10 right-1/3 w-40 h-40 bg-teal-900/15 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Title */}
        <h1 className="text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-emerald-300 drop-shadow-lg animate-float tracking-tight flex items-center gap-3">
          <GiCardJoker className="text-cyan-300 text-5xl drop-shadow-lg" />
          Memory Card
        </h1>

        {/* Difficulty Selector */}
        <div className="flex gap-3 mb-5">
          {Object.entries(DIFFICULTY_CONFIG).map(([key, cfg]) => {
            const IconComp = cfg.icon;
            const isActive = difficulty === key;
            return (
              <button
                key={key}
                onClick={() => setDifficulty(key)}
                className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 flex items-center gap-2
                  ${isActive
                    ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 shadow-lg shadow-cyan-500/30 scale-105'
                    : 'bg-white/10 text-white/80 border border-white/10 hover:bg-white/20 hover:text-white hover:scale-105 backdrop-blur-sm'
                  }`}
              >
                <IconComp />
                {cfg.label} ({cfg.pairs})
              </button>
            );
          })}
        </div>

        <ScoreBoard
          moves={moves}
          seconds={seconds}
          matchedCount={matchedCards.length / 2}
          totalPairs={totalPairs}
          onReset={resetGame}
        />

        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl shadow-2xl shadow-slate-900/50">
          <GameBoard
            cards={cards}
            flippedCards={flippedCards}
            matchedCards={matchedCards}
            onFlip={handleCardFlip}
            totalPairs={totalPairs}
          />
        </div>
      </div>
    </div>
  );
}