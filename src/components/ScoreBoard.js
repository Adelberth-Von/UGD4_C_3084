import React from 'react';
import { FaClock, FaLocationArrow, FaCheck, FaSyncAlt, FaRedo } from 'react-icons/fa';

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function ScoreBoard({ moves, seconds, matchedCount, totalPairs, onReset }) {
  const isGameComplete = matchedCount === totalPairs && totalPairs > 0;

  return (
    <div className="text-center mb-6 w-full max-w-md">
      <div className="flex justify-center gap-4 mb-5">

        {/* Waktu */}
        <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl">
          <p className="text-xs font-medium text-indigo-300 uppercase tracking-wider flex items-center justify-center gap-1">
            <FaClock className="text-indigo-400" /> Waktu
          </p>
          <p className="text-2xl font-bold text-white mt-1">{formatTime(seconds)}</p>
        </div>

        {/* Percobaan */}
        <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl">
          <p className="text-xs font-medium text-indigo-300 uppercase tracking-wider flex items-center justify-center gap-1">
            <FaLocationArrow className="text-indigo-400" /> Percobaan
          </p>
          <p className="text-2xl font-bold text-white mt-1">{moves}</p>
        </div>

        {/* Ditemukan */}
        <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl">
          <p className="text-xs font-medium text-indigo-300 uppercase tracking-wider flex items-center justify-center gap-1">
            <FaCheck className="text-indigo-400" /> Ditemukan
          </p>
          <p className="text-2xl font-bold text-white mt-1">{matchedCount}/{totalPairs}</p>
        </div>
      </div>

      {/* Pesan selamat dengan animasi warna */}
      {isGameComplete && (
        <div className="bg-yellow-950/60 border border-yellow-500/50 rounded-2xl px-6 py-4 mb-5 backdrop-blur-sm shadow-lg shadow-yellow-500/20">
          <p className="font-bold text-lg leading-relaxed animate-color-cycle">
            🎉 Selamat! Selesai dalam waktu {formatTime(seconds)} dengan {moves} percobaan!
          </p>
        </div>
      )}

      {/* Tombol Reset */}
      {isGameComplete ? (
        <button
          onClick={onReset}
          className="px-8 py-2.5 bg-gradient-to-r from-yellow-400 to-amber-400 text-indigo-950 font-bold rounded-full hover:from-yellow-300 hover:to-amber-300 transition-all duration-200 shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:shadow-yellow-400/30 hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto"
        >
          <FaRedo /> Main Lagi
        </button>
      ) : (
        <button
          onClick={onReset}
          className="px-8 py-2.5 bg-gradient-to-r from-yellow-400 to-amber-400 text-indigo-950 font-bold rounded-full hover:from-yellow-300 hover:to-amber-300 transition-all duration-200 shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:shadow-yellow-400/30 hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto"
        >
          <FaSyncAlt /> Acak Ulang
        </button>
      )}
    </div>
  );
}

export default ScoreBoard;