import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { creatures, getPieceById } from '@/data/creatures';
import { FossilPiece as FossilPieceType } from '@/types';
import FossilPiece from './FossilPiece';

export default function AssemblyTable() {
  const {
    currentCreatureId,
    setCurrentCreature,
    placedPieces,
    placePiece,
    removePlacedPiece,
    isCreatureComplete,
  } = useGameStore();

  const [activeDropCell, setActiveDropCell] = useState<string | null>(null);
  const [wrongCell, setWrongCell] = useState<string | null>(null);

  const currentCreature = creatures.find((c) => c.id === currentCreatureId)!;
  const isComplete = isCreatureComplete(currentCreatureId);

  const cellWidth = 100;
  const cellHeight = 100;

  const handleDragOver = (e: React.DragEvent, row: number, col: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setActiveDropCell(`${row}-${col}`);
  };

  const handleDragLeave = () => {
    setActiveDropCell(null);
  };

  const handleDrop = (e: React.DragEvent, row: number, col: number) => {
    e.preventDefault();
    setActiveDropCell(null);

    const pieceId = e.dataTransfer.getData('pieceId');
    if (!pieceId) return;

    const result = getPieceById(pieceId);
    if (!result) return;

    const { piece } = result;
    const isCorrect =
      piece.gridPosition.row === row && piece.gridPosition.col === col;

    if (isCorrect) {
      placePiece(pieceId, true);
    } else {
      setWrongCell(`${row}-${col}`);
      setTimeout(() => setWrongCell(null), 500);
    }
  };

  const handlePieceClick = (piece: FossilPieceType) => {
    if (placedPieces[piece.id]) {
      removePlacedPiece(piece.id);
    }
  };

  const progress =
    (Object.values(placedPieces).filter(Boolean).length / currentCreature.pieces.length) * 100;

  return (
    <div className="relative h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-xl text-fossil-ivory font-bold tracking-wider">
            🔬 拼接工作台
          </h2>
          <p className="text-xs text-fossil-ivory/60 mt-1">
            将化石碎片拖拽到正确位置，还原史前生物
          </p>
        </div>

        <div className="flex items-center gap-2">
          {creatures.map((creature) => {
            const complete = isCreatureComplete(creature.id);
            return (
              <button
                key={creature.id}
                onClick={() => setCurrentCreature(creature.id)}
                className={`px-3 py-2 rounded-lg font-display text-sm transition-all ${
                  currentCreatureId === creature.id
                    ? 'bg-gradient-to-br from-sand to-sand-dark text-soil-dark shadow-lg'
                    : complete
                    ? 'bg-bronze/40 text-fossil-ivory border border-bronze/60'
                    : 'bg-black/30 text-fossil-ivory/70 hover:bg-black/50'
                }`}
              >
                {complete && '✓ '}
                {creature.chineseName}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-xs text-fossil-ivory/70 mb-1">
          <span className="font-display">拼接进度</span>
          <span className="font-display">
            {Object.values(placedPieces).filter(Boolean).length} / {currentCreature.pieces.length}
          </span>
        </div>
        <div className="h-2 bg-black/40 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              isComplete
                ? 'bg-gradient-to-r from-bronze via-bronze-light to-bronze animate-pulse'
                : 'bg-gradient-to-r from-sand-dark via-sand to-sand-light'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex-1 relative bg-gradient-to-br from-black/40 to-black/20 rounded-xl border border-parchment/20 p-6 overflow-hidden grid-cell-guide">
        <div
          className="relative mx-auto"
          style={{
            width: currentCreature.gridSize.cols * cellWidth,
            height: currentCreature.gridSize.rows * cellHeight,
          }}
        >
          {Array.from({ length: currentCreature.gridSize.rows }).map((_, row) =>
            Array.from({ length: currentCreature.gridSize.cols }).map((_, col) => {
              const cellKey = `${row}-${col}`;
              const expectedPiece = currentCreature.pieces.find(
                (p) => p.gridPosition.row === row && p.gridPosition.col === col
              );
              const isPlaced = expectedPiece && placedPieces[expectedPiece.id];
              const isActive = activeDropCell === cellKey;
              const isWrong = wrongCell === cellKey;

              return (
                <div
                  key={cellKey}
                  onDragOver={(e) => handleDragOver(e, row, col)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, row, col)}
                  onClick={() => expectedPiece && isPlaced && handlePieceClick(expectedPiece)}
                  className={`absolute border transition-all duration-300 rounded-lg flex items-center justify-center ${
                    isPlaced
                      ? 'border-bronze/60 bg-bronze/10'
                      : expectedPiece
                      ? 'border-dashed border-fossil-ivory/20 hover:border-fossil-ivory/40'
                      : 'border-transparent'
                  } ${isActive ? 'drop-target-active scale-105' : ''} ${
                    isWrong ? 'animate-shake border-red-500/60 bg-red-500/10' : ''
                  } ${expectedPiece && !isPlaced ? 'cursor-pointer' : ''}`}
                  style={{
                    left: col * cellWidth,
                    top: row * cellHeight,
                    width: cellWidth,
                    height: cellHeight,
                  }}
                >
                  {isPlaced && expectedPiece && (
                    <div className="animate-float-up">
                      <FossilPiece piece={expectedPiece} size="medium" draggable={false} />
                    </div>
                  )}

                  {!isPlaced && expectedPiece && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-30 transition-opacity">
                      <svg width={80} height={80} viewBox="0 0 80 80">
                        <path
                          d={expectedPiece.svgPath}
                          fill="none"
                          stroke="#FFFFF0"
                          strokeWidth="1"
                          strokeDasharray="4 2"
                          opacity="0.5"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {isComplete && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-float-up">
            <div className="text-center animate-success-burst">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="font-display text-3xl text-fossil-ivory font-bold mb-2">
                {currentCreature.chineseName}
              </h3>
              <p className="font-display text-sand-light italic">
                {currentCreature.name}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
