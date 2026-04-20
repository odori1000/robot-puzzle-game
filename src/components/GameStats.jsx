import React, { useEffect } from 'react';
import { Timer, Move, Image as ImageIcon } from 'lucide-react';

export default function GameStats({ moves, time, setTime, isPlaying, imageUrl }) {
  useEffect(() => {
    let timerId;
    if (isPlaying) {
      timerId = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(timerId);
  }, [isPlaying, setTime]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 bg-white p-4 rounded-xl shadow-sm border border-slate-100 w-full justify-between">
      <div className="flex gap-8">
        <div className="flex items-center gap-2">
          <Move className="w-5 h-5 text-brand-500" />
          <span className="font-bold text-lg">{moves}</span>
          <span className="text-slate-500 text-sm">이동</span>
        </div>
        <div className="flex items-center gap-2">
          <Timer className="w-5 h-5 text-brand-500" />
          <span className="font-bold text-lg tracking-wider">{formatTime(time)}</span>
          <span className="text-slate-500 text-sm">시간</span>
        </div>
      </div>
      
      {imageUrl && (
        <div className="relative group">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors text-sm font-medium">
            <ImageIcon className="w-4 h-4" />
            원본 보기 (Hover)
          </button>
          
          <div className="absolute top-1/2 -translate-y-1/2 right-full mr-4 sm:top-10 sm:-translate-y-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50 shadow-xl rounded-xl border border-slate-200 overflow-hidden bg-white">
            <img src={imageUrl} alt="Original" className="w-[300px] max-w-[80vw] h-auto object-cover" />
          </div>
        </div>
      )}
    </div>
  );
}
