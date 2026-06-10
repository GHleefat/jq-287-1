import { useState } from 'react';
import { FossilPiece as FossilPieceType } from '@/types';

interface FossilPieceProps {
  piece: FossilPieceType;
  size?: 'small' | 'medium' | 'large';
  draggable?: boolean;
  onDragStart?: (piece: FossilPieceType) => void;
  onDragEnd?: () => void;
  showName?: boolean;
  isPlaced?: boolean;
  className?: string;
}

export default function FossilPiece({
  piece,
  size = 'medium',
  draggable = true,
  onDragStart,
  onDragEnd,
  showName = false,
  isPlaced = false,
  className = '',
}: FossilPieceProps) {
  const [isDragging, setIsDragging] = useState(false);

  const sizeMap = {
    small: { width: 40, height: 40 },
    medium: { width: 70, height: 70 },
    large: { width: 120, height: 120 },
  };

  const { width, height } = sizeMap[size];

  const handleDragStart = (e: React.DragEvent) => {
    if (!draggable || isPlaced) {
      e.preventDefault();
      return;
    }
    setIsDragging(true);
    e.dataTransfer.setData('pieceId', piece.id);
    e.dataTransfer.effectAllowed = 'move';
    onDragStart?.(piece);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    onDragEnd?.();
  };

  return (
    <div
      className={`relative flex flex-col items-center transition-all duration-200 ${
        isDragging ? 'dragging' : ''
      } ${isPlaced ? 'opacity-50 cursor-not-allowed' : 'cursor-grab hover:scale-105'} ${className}`}
      draggable={draggable && !isPlaced}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 80 80"
        className={`fossil-piece-shadow ${!isPlaced ? 'hover:glow-effect' : ''} transition-all`}
      >
        <g transform="scale(0.85) translate(7, 7)">
          <path
            d={piece.svgPath}
            fill={piece.color}
            stroke="#8B7355"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <path
            d={piece.svgPath}
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.5"
            strokeLinejoin="round"
            transform="translate(1, -1)"
          />
        </g>
      </svg>
      {showName && (
        <span className="mt-1 text-xs text-fossil-ivory/80 font-display tracking-wide">
          {piece.name}
        </span>
      )}
    </div>
  );
}
