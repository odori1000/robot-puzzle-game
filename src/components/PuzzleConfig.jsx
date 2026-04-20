import React from 'react';
import { Settings } from 'lucide-react';

export default function PuzzleConfig({ size, setSize, onReset }) {
  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-2">
        <Settings className="w-5 h-5 text-slate-500" />
        <span className="font-semibold text-slate-700">난이도:</span>
      </div>
      <div className="flex gap-2">
        {[3, 4, 5].map((s) => (
          <button
            key={s}
            onClick={() => { setSize(s); onReset(); }}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              size === s 
              ? 'bg-brand-500 text-white shadow-sm' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {s}x{s}
          </button>
        ))}
      </div>
    </div>
  );
}
