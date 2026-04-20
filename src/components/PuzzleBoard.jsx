import React from 'react';

export default function PuzzleBoard({ size, tiles, onMove, imageUrl, isSolved, showHints }) {
  const getPos = (index) => ({
    x: index % size,
    y: Math.floor(index / size)
  });

  return (
    <div className="relative w-full max-w-[500px] aspect-square mx-auto bg-slate-200 p-1 rounded-xl shadow-inner border border-slate-300 overflow-hidden">
      {!isSolved ? (
        <div className="w-full h-full relative bg-slate-800 rounded-lg">
          {tiles.map((tileValue, currentIndex) => {
            if (tileValue === size * size - 1) return null;
            
            const currentPos = getPos(currentIndex);
            const originalPos = getPos(tileValue);

            return (
              <div
                key={tileValue}
                onClick={() => onMove(currentIndex)}
                className="absolute tile-transition rounded-[4px] overflow-hidden cursor-pointer shadow-sm hover:z-10 hover:shadow-md border border-white/20 flex items-center justify-center"
                style={{
                  width: `calc(${100 / size}% - 2px)`,
                  height: `calc(${100 / size}% - 2px)`,
                  left: `calc(${currentPos.x * (100 / size)}% + 1px)`,
                  top: `calc(${currentPos.y * (100 / size)}% + 1px)`,
                  backgroundImage: `url(${imageUrl})`,
                  backgroundSize: `${size * 100}% ${size * 100}%`,
                  backgroundPosition: `${size > 1 ? (originalPos.x / (size - 1)) * 100 : 0}% ${size > 1 ? (originalPos.y / (size - 1)) * 100 : 0}%`
                }}
              >
                {showHints && (
                  <div className="bg-black/40 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center text-lg shadow-sm backdrop-blur-[2px]">
                    {tileValue + 1}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div 
          className="w-full h-full rounded-lg bg-cover bg-center animate-pulse"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      )}
    </div>
  );
}
