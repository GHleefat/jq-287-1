import { useGameStore } from '@/store/gameStore';
import { getPieceById } from '@/data/creatures';
import FossilPiece from './FossilPiece';

export default function Inventory() {
  const { collectedPieces, placedPieces } = useGameStore();

  const collectedWithData = collectedPieces
    .map((id) => getPieceById(id))
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="relative p-4 bg-gradient-to-b from-parchment/10 to-parchment/5 rounded-xl border border-parchment/20 backdrop-blur-md shadow-xl">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎒</span>
          <h3 className="font-display text-lg text-fossil-ivory font-bold tracking-wider">
            化石背包
          </h3>
        </div>
        <span className="px-3 py-1 bg-bronze/30 rounded-full text-sm text-fossil-ivory font-display border border-bronze/50">
          {collectedPieces.length} 件
        </span>
      </div>

      <div className="scroll-decoration h-px mb-3" />

      <div className="min-h-[120px] max-h-[160px] overflow-y-auto">
        {collectedWithData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[100px] text-fossil-ivory/40">
            <span className="text-3xl mb-2 opacity-50">🦴</span>
            <p className="font-display text-sm">尚未收集任何化石</p>
            <p className="text-xs mt-1">前往地层挖掘吧！</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {collectedWithData.map(({ piece }) => (
              <div
                key={piece.id}
                className="relative p-2 bg-black/30 rounded-lg border border-fossil-ivory/10 hover:border-fossil-ivory/30 transition-all"
              >
                <FossilPiece
                  piece={piece}
                  size="small"
                  showName={true}
                  isPlaced={!!placedPieces[piece.id]}
                />
                {placedPieces[piece.id] && (
                  <div className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center bg-bronze rounded-full text-xs text-white">
                    ✓
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {collectedWithData.length > 0 && (
        <p className="mt-3 text-xs text-fossil-ivory/50 text-center font-display">
          💡 拖拽碎片到右侧拼接台对应位置
        </p>
      )}
    </div>
  );
}
