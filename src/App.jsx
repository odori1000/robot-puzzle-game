import React, { useState, useEffect, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import PuzzleBoard from './components/PuzzleBoard';
import PuzzleConfig from './components/PuzzleConfig';
import GameStats from './components/GameStats';
import HighScores from './components/HighScores';
import { PartyPopper } from 'lucide-react';

function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [size, setSize] = useState(3);
  const [tiles, setTiles] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [highScores, setHighScores] = useState(() => {
    const saved = localStorage.getItem('robotPuzzleScores');
    return saved ? JSON.parse(saved) : { 3: [], 4: [], 5: [] };
  });

  useEffect(() => {
    localStorage.setItem('robotPuzzleScores', JSON.stringify(highScores));
  }, [highScores]);

  // Initialize or shuffle puzzle
  const initPuzzle = useCallback((currentSize) => {
    const tileCount = currentSize * currentSize;
    let arr = Array.from({ length: tileCount - 1 }, (_, i) => i);
    
    // Fisher-Yates shuffle
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    
    // Count inversions to ensure solvable
    let inversions = 0;
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] > arr[j]) inversions++;
      }
    }
    
    // For grid with empty tile at bottom-right, inversion count must be even
    if (inversions % 2 !== 0) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    
    arr.push(tileCount - 1); // Empty tile at the very end
    setTiles(arr);
    setMoves(0);
    setTime(0);
    setIsPlaying(true);
    setIsSolved(false);
    setHintUsed(false);
    setShowHints(false);
  }, []);

  const updateHighScores = useCallback((currentSize, currentTime, currentMoves) => {
    setHighScores(prev => {
      const currentList = prev[currentSize] || [];
      const newList = [...currentList, { time: currentTime, moves: currentMoves, date: new Date().toLocaleDateString() }]
        .sort((a, b) => a.time - b.time || a.moves - b.moves)
        .slice(0, 3);
      return { ...prev, [currentSize]: newList };
    });
  }, []);

  const handleImageUpload = (url) => {
    setImageUrl(url);
    initPuzzle(size);
  };

  const handleReset = () => {
    if (imageUrl) initPuzzle(size);
  };

  const handleSizeChange = (newSize) => {
    setSize(newSize);
    if (imageUrl) initPuzzle(newSize);
  };

  const handleMove = (index) => {
    if (!isPlaying || isSolved) return;

    const emptyIndex = tiles.indexOf(size * size - 1);
    
    // Check if clicked tile is adjacent to empty tile
    const clickedPos = { x: index % size, y: Math.floor(index / size) };
    const emptyPos = { x: emptyIndex % size, y: Math.floor(emptyIndex / size) };
    
    const isAdjacent = 
      (Math.abs(clickedPos.x - emptyPos.x) === 1 && clickedPos.y === emptyPos.y) ||
      (Math.abs(clickedPos.y - emptyPos.y) === 1 && clickedPos.x === emptyPos.x);

    if (isAdjacent) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      setTiles(newTiles);
      setMoves(m => m + 1);

      // Check if solved
      const solved = newTiles.every((val, i) => val === i);
      if (solved) {
        setIsSolved(true);
        setIsPlaying(false);
        if (!hintUsed) {
          updateHighScores(size, time, moves);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-12 px-4 selection:bg-brand-500/30 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-brand-100 rounded-2xl mb-2 text-brand-500 ring-4 ring-brand-50 shadow-sm transition-transform hover:scale-110">
            <PartyPopper className="w-8 h-8" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            로봇 퍼즐 게임
          </h1>
          <p className="text-lg text-slate-600">
            방금 만든 캐릭터 이미지를 불러와서 퍼즐을 즐겨보세요!
          </p>
        </header>

        <main className="space-y-6">
          <HighScores scores={highScores[size]} size={size} />
          {!imageUrl ? (
            <div className="space-y-8 animate-in fade-in flex flex-col items-center duration-500">
              <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 inline-block">
                <PuzzleConfig size={size} setSize={handleSizeChange} onReset={handleReset} />
              </div>
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <PuzzleConfig size={size} setSize={handleSizeChange} onReset={handleReset} />
                <button 
                  onClick={handleReset}
                  className="px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl font-semibold transition-colors focus:ring-2 ring-slate-400 outline-none flex-1 sm:flex-none"
                >
                  다시 섞기
                </button>
                <button 
                  onClick={() => setImageUrl(null)}
                  className="px-6 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl font-semibold transition-colors focus:ring-2 ring-brand-400 outline-none flex-1 sm:flex-none"
                >
                  첫 화면으로
                </button>
              </div>

              <GameStats 
                moves={moves} 
                time={time} 
                setTime={setTime} 
                isPlaying={isPlaying} 
                imageUrl={imageUrl} 
              />

              <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100">
                <PuzzleBoard 
                  size={size} 
                  tiles={tiles} 
                  onMove={handleMove} 
                  imageUrl={imageUrl} 
                  isSolved={isSolved}
                  showHints={showHints}
                />
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => {
                    setShowHints(!showHints);
                    if (!showHints) setHintUsed(true);
                  }}
                  className={`px-6 py-2 rounded-xl font-semibold transition-all shadow-sm flex items-center gap-2 ${
                    showHints 
                    ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-lg">💡</span>
                  {showHints ? "숫자 힌트 끄기" : "숫자 힌트 보기"}
                </button>
              </div>
              
              {hintUsed && !isSolved && (
                <p className="text-center text-xs text-slate-400 italic">
                  * 힌트를 사용하면 최고 기록에 등록되지 않습니다.
                </p>
              )}

              {isSolved && (
                <div className="bg-brand-50 border border-brand-200 text-brand-800 p-6 rounded-2xl text-center space-y-2 animate-in fade-in zoom-in-105 duration-500 shadow-md">
                  <h3 className="text-2xl font-bold">성공입니다! 🎉</h3>
                  <p className="text-brand-700 text-lg">
                    <span className="font-semibold text-brand-900">{moves}</span>번 이동하여 <span className="font-semibold text-brand-900">{time}</span>초 만에 완성했습니다!
                  </p>
                  <button 
                    onClick={() => setImageUrl(null)}
                    className="mt-6 px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-colors shadow hover:shadow-lg active:scale-95 inline-block"
                  >
                    다른 이미지로 하기
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
