import React from 'react';
import { Trophy, Medal, Clock, Move } from 'lucide-react';

export default function HighScores({ scores, size }) {
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  if (!scores || scores.length === 0) {
    return (
      <div className="bg-white/50 border border-dashed border-slate-200 rounded-2xl p-4 text-center">
        <p className="text-slate-400 text-sm font-medium">
          🏆 아직 {size}x{size} 최고 기록이 없습니다. <br />
          <span className="text-[10px]">힌트 없이 클리어하여 첫 기록을 남겨보세요!</span>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          최고 기록 <span className="text-slate-400 font-normal">(힌트 미사용)</span>
        </h3>
        <span className="bg-brand-100 text-brand-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
          Rankings
        </span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-50">
        {scores.map((score, index) => (
          <div key={index} className="px-6 py-4 flex items-center sm:flex-col sm:text-center gap-4 transition-colors hover:bg-slate-50/50">
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
              index === 0 ? 'bg-amber-100 text-amber-600' :
              index === 1 ? 'bg-slate-100 text-slate-500' :
              'bg-orange-50 text-orange-600'
            }`}>
              <Medal className="w-6 h-6" />
              <span className="absolute mt-8 text-[10px] font-black">{index + 1}위</span>
            </div>
            
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-1 sm:justify-center">
                <Clock className="w-3 h-3 text-slate-400" />
                <span className="text-lg font-bold text-slate-900 tracking-tight">{formatTime(score.time)}</span>
              </div>
              <div className="flex items-center gap-1 sm:justify-center text-[10px] text-slate-500 font-medium">
                <Move className="w-2.5 h-2.5" />
                <span>{score.moves}회 이동</span>
                <span className="mx-1">•</span>
                <span>{score.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
