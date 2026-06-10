import { X, BookOpen } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { creatures } from '@/data/creatures';

export default function InfoPanel() {
  const { showInfoPanel, setShowInfoPanel, currentCreatureId, completedCreatures } =
    useGameStore();

  const currentCreature = creatures.find((c) => c.id === currentCreatureId);

  if (!showInfoPanel || !currentCreature) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/70 backdrop-blur-sm animate-float-up"
      onClick={() => setShowInfoPanel(false)}
    >
      <div
        className="relative w-full max-w-2xl bg-gradient-to-br from-parchment to-parchment-dark rounded-2xl shadow-2xl overflow-hidden animate-scroll-unfold origin-top"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-soil-dark/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-soil-dark/40 to-transparent" />

        <button
          onClick={() => setShowInfoPanel(false)}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-soil-dark transition-all"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="flex items-start gap-3 mb-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-bronze/20 border-2 border-bronze/40">
              <BookOpen className="text-bronze" size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-3 py-1 bg-bronze/20 rounded-full text-xs font-display text-bronze font-bold tracking-wider">
                  新发现！
                </span>
                {completedCreatures.length > 1 && (
                  <span className="px-3 py-1 bg-soil-dark/20 rounded-full text-xs font-display text-soil-dark">
                    已解锁 {completedCreatures.length} / {creatures.length}
                  </span>
                )}
              </div>
              <h2 className="font-display text-4xl text-soil-dark font-black tracking-wider">
                {currentCreature.chineseName}
              </h2>
              <p className="font-display text-lg italic text-soil-dark/70 mt-1">
                {currentCreature.name}
              </p>
            </div>
          </div>

          <div className="scroll-decoration mb-6" />

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-black/5 rounded-xl border border-black/10">
              <h4 className="font-display text-xs text-soil-dark/60 uppercase tracking-wider mb-1">
                地质年代
              </h4>
              <p className="font-display text-lg text-soil-dark font-bold">
                {currentCreature.era}
              </p>
            </div>
            <div className="p-4 bg-black/5 rounded-xl border border-black/10">
              <h4 className="font-display text-xs text-soil-dark/60 uppercase tracking-wider mb-1">
                时期
              </h4>
              <p className="font-display text-lg text-soil-dark font-bold">
                {currentCreature.period}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-display text-sm text-soil-dark/80 font-bold mb-3 tracking-wider flex items-center gap-2">
              <span>📜</span> 化石档案
            </h4>
            <div className="p-5 bg-black/5 rounded-xl border border-black/10">
              <p className="text-soil-dark/90 leading-relaxed text-base">
                {currentCreature.description}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-black/10">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🦴</span>
              <span className="font-display text-sm text-soil-dark/70">
                收集碎片：{currentCreature.pieces.length} 件
              </span>
            </div>
            <button
              onClick={() => setShowInfoPanel(false)}
              className="px-6 py-3 bg-gradient-to-r from-bronze to-bronze-dark text-white rounded-xl font-display font-bold tracking-wider shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              继续探索
            </button>
          </div>
        </div>

        <div className="absolute -top-10 left-8 text-6xl opacity-20 rotate-12 pointer-events-none">
          {currentCreature.id === 'mammoth' ? '🦣' : '🦖'}
        </div>
        <div className="absolute -bottom-10 right-8 text-6xl opacity-20 -rotate-12 pointer-events-none">
          {currentCreature.id === 'mammoth' ? '🦴' : '🦴'}
        </div>
      </div>
    </div>
  );
}
