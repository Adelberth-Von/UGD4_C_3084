import React from 'react';
import { FaQuestion } from 'react-icons/fa';

function Card({ card, isFlipped, isMatched, onFlip }) {
  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

  return (
    <div
      onClick={handleClick}
      style={{ perspective: '800px' }}
      className="w-24 h-24 cursor-pointer select-none"
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: isOpen ? 'rotateY(180deg)' : 'rotateY(0deg)',
          position: 'relative',
          width: '100%',
          height: '100%',
        }}
      >
        {/* Card Back - cyan ke teal ke emerald */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="absolute inset-0 flex items-center justify-center rounded-2xl
            bg-gradient-to-br from-cyan-400 via-teal-500 to-emerald-600
            shadow-lg shadow-cyan-500/50
            border border-cyan-300/50
            hover:from-cyan-300 hover:via-teal-400 hover:to-emerald-500
            hover:shadow-cyan-400/70 hover:shadow-xl
            hover:scale-110
            transition-all duration-200"
        >
          <FaQuestion className="text-white text-2xl drop-shadow-lg" />
        </div>

        {/* Card Front - smooth transition saat matched */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            transition: 'background 0.6s ease, border-color 0.6s ease, box-shadow 0.6s ease',
            background: isMatched
              ? 'linear-gradient(135deg, #1e293b, #334155, #1e293b)'
              : 'linear-gradient(135deg, #f1f5f9, #ffffff, #f1f5f9)',
          }}
          className={`absolute inset-0 flex items-center justify-center rounded-2xl
            border-2
            ${isMatched
              ? 'border-cyan-400 animate-pulse-glow'
              : 'border-slate-300 shadow-md'
            }`}
        >
          <span className={isMatched ? '' : 'animate-bounce-once'}>
            <IconComponent
              style={{ color: card.color }}
              className="text-4xl drop-shadow-lg"
            />
          </span>
        </div>
      </div>
    </div>
  );
}

export default Card;