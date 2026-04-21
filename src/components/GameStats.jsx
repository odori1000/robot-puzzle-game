import React, { useEffect } from 'react';
import { Timer, Move, Image as ImageIcon } from 'lucide-react';

export default function GameStats({ moves, time, setTime, isPlaying, imageUrl }) {
  const [showOriginal, setShowOriginal] = React.useState(false);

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
        <div className="relative">
          <button 
            onBlur={() => setShowOriginal(false)}
            onClick={() => setShowOriginal(!showOriginal)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors text-sm font-medium focus:ring-2 ring-slate-300 outline-none"
          >
            <ImageIcon className="w-4 h-4" />
            원본 보기 {showOriginal ? '닫기' : ''}
          </button>
          
          {showOriginal && (
            <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 z-50 animate-in fade-in zoom-in-95 duration-200">
              <div className="bg-white p-2 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden ring-4 ring-black/5">
                <img 
                  src={imageUrl} 
                  alt="Original" 
                  className="w-[280px] max-w-[85vw] h-auto object-contain rounded-lg"
                />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-slate-200 rotate-45 hidden sm:block"></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
