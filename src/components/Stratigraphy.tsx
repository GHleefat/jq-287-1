import { useRef, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { soilLayers } from '@/data/layers';
import { getPieceById } from '@/data/creatures';
import Particles from './Particles';
import FossilPiece from './FossilPiece';

interface ParticleData {
  trigger: number;
  x: number;
  y: number;
  colors: string[];
}

export default function Stratigraphy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    currentTool,
    excavationSpots,
    excavateSpot,
    cleanSpot,
    collectedPieces,
  } = useGameStore();

  const [particleData, setParticleData] = useState<ParticleData>({
    trigger: 0,
    x: 0,
    y: 0,
    colors: [],
  });
  const [hoveredSpot, setHoveredSpot] = useState<string | null>(null);
  const [justCollectedPiece, setJustCollectedPiece] = useState<string | null>(null);

  const handleSpotClick = (spotId: string, e: React.MouseEvent) => {
    const spot = excavationSpots.find((s) => s.id === spotId);
    if (!spot) return;

    const rect = containerRef.current?.getBoundingClientRect();
    const x = e.clientX - (rect?.left || 0);
    const y = e.clientY - (rect?.top || 0);

    if (currentTool === 'hammer' && !spot.excavated) {
      const success = excavateSpot(spotId);
      if (success) {
        const layer = soilLayers.find((l) => l.id === spot.layerId);
        setParticleData({
          trigger: Date.now(),
          x,
          y,
          colors: layer?.colors || ['#C4A35A'],
        });
      }
    } else if (currentTool === 'brush' && spot.excavated && !spot.cleaned) {
      const success = cleanSpot(spotId);
      if (success) {
        setParticleData({
          trigger: Date.now(),
          x,
          y,
          colors: ['#D4B87A', '#E8D5A3', '#C9B896'],
        });

        if (spot.pieceId && !collectedPieces.includes(spot.pieceId)) {
          setTimeout(() => {
            setJustCollectedPiece(spot.pieceId!);
            setTimeout(() => setJustCollectedPiece(null), 2000);
          }, 600);
        }
      }
    }
  };

  const getSpotCursor = (spot: typeof excavationSpots[0]) => {
    if (currentTool === 'hammer' && !spot.excavated) return 'cursor-crosshair';
    if (currentTool === 'brush' && spot.excavated && !spot.cleaned) return 'cursor-pointer';
    return 'cursor-default';
  };

  return (
    <div className="relative h-full w-full">
      <div className="absolute top-4 left-4 z-10">
        <h2 className="font-display text-xl text-fossil-ivory font-bold tracking-wider">
          地层剖面
        </h2>
        <p className="text-xs text-fossil-ivory/60 mt-1">
          点击使用 {currentTool === 'hammer' ? '锤子挖掘' : '刷子清理'}
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative h-full w-full overflow-hidden rounded-xl texture-noise"
      >
        {soilLayers.map((layer, index) => (
          <div
            key={layer.id}
            className="absolute left-0 right-0 layer-texture"
            style={{
              top: `${index * (100 / soilLayers.length)}%`,
              height: `${100 / soilLayers.length + 1}%`,
              background: `linear-gradient(180deg, ${layer.colors[0]} 0%, ${layer.colors[1]} 50%, ${layer.colors[2]} 100%)`,
            }}
          >
            <div className="absolute right-3 top-2 flex flex-col items-end">
              <span className="text-xs font-display text-white/70 font-semibold drop-shadow-lg">
                {layer.name}
              </span>
              <span className="text-[10px] text-white/50">{layer.era}</span>
            </div>
            <div
              className="absolute left-0 right-0 bottom-0 h-px"
              style={{
                background:
                  index < soilLayers.length - 1
                    ? 'linear-gradient(90deg, transparent, rgba(0,0,0,0.3), transparent)'
                    : 'transparent',
              }}
            />
          </div>
        ))}

        {excavationSpots.map((spot) => {
          const hasPiece = spot.pieceId !== null;
          const pieceData = spot.pieceId ? getPieceById(spot.pieceId) : null;
          const isHovered = hoveredSpot === spot.id;

          return (
            <div
              key={spot.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${getSpotCursor(
                spot
              )} transition-all duration-200`}
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                zIndex: spot.excavated ? 5 : 2,
              }}
              onClick={(e) => handleSpotClick(spot.id, e)}
              onMouseEnter={() => setHoveredSpot(spot.id)}
              onMouseLeave={() => setHoveredSpot(null)}
            >
              {!spot.excavated && (
                <div
                  className={`w-10 h-10 rounded-full transition-all duration-300 ${
                    isHovered && currentTool === 'hammer'
                      ? 'scale-125 bg-black/20 ring-2 ring-white/40'
                      : 'bg-black/10'
                  }`}
                />
              )}

              {spot.excavated && !spot.cleaned && (
                <div className="relative">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br from-black/40 to-black/60 transition-all duration-300 ${
                      isHovered && currentTool === 'brush'
                        ? 'scale-110 ring-2 ring-sand-light/50'
                        : ''
                    }`}
                  >
                    {hasPiece && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-6 h-6 rounded bg-fossil-ivory/30 animate-pulse" />
                      </div>
                    )}
                  </div>
                  {isHovered && currentTool === 'brush' && hasPiece && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 bg-black/80 rounded text-xs text-fossil-ivory font-display">
                      发现化石！点击清理
                    </div>
                  )}
                </div>
              )}

              {spot.cleaned && hasPiece && pieceData && (
                <div className="animate-float-up">
                  <FossilPiece piece={pieceData.piece} size="small" draggable={false} />
                </div>
              )}

              {spot.cleaned && !hasPiece && (
                <div className="w-8 h-8 rounded-full bg-black/20 border border-white/10" />
              )}
            </div>
          );
        })}

        <Particles
          trigger={particleData.trigger}
          originX={particleData.x}
          originY={particleData.y}
          colors={particleData.colors}
        />

        {justCollectedPiece && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
            <div className="animate-success-burst px-6 py-3 bg-bronze/90 rounded-xl border-2 border-fossil-ivory/50 shadow-2xl">
              <p className="font-display text-lg text-fossil-ivory font-bold">
                ✨ 获得化石碎片！
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
