import Stratigraphy from '@/components/Stratigraphy';
import ToolBar from '@/components/ToolBar';
import Inventory from '@/components/Inventory';
import AssemblyTable from '@/components/AssemblyTable';
import InfoPanel from '@/components/InfoPanel';
import { useGameStore } from '@/store/gameStore';
import { creatures } from '@/data/creatures';

export default function Home() {
  const { completedCreatures } = useGameStore();

  return (
    <div className="h-screen w-screen overflow-hidden bg-gradient-to-br from-[#2C1810] via-[#1A0F0A] to-[#0D0705] p-4 texture-noise">
      <div className="h-full flex flex-col gap-4">
        <header className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-soil-dark/60 via-soil-surface/40 to-soil-dark/60 rounded-xl border border-sand/20 backdrop-blur-sm shadow-lg">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🦴</span>
              <div>
                <h1 className="font-display text-2xl text-fossil-ivory font-black tracking-widest">
                  古生物化石实验室
                </h1>
                <p className="text-xs text-fossil-ivory/50 font-display tracking-wider">
                  PALEONTOLOGY FOSSIL LAB
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏆</span>
              <div className="flex flex-col">
                <span className="font-display text-xs text-fossil-ivory/60 tracking-wider">
                  已完成
                </span>
                <span className="font-display text-lg text-sand font-bold">
                  {completedCreatures.length} / {creatures.length}
                </span>
              </div>
            </div>
            <ToolBar />
          </div>
        </header>

        <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
          <div className="col-span-5 flex flex-col gap-4 min-h-0">
            <div className="flex-1 min-h-0">
              <Stratigraphy />
            </div>
            <div className="flex-shrink-0">
              <Inventory />
            </div>
          </div>

          <div className="col-span-7 min-h-0">
            <AssemblyTable />
          </div>
        </div>

        <footer className="flex items-center justify-between px-4 py-2 bg-black/30 rounded-lg border border-fossil-ivory/10">
          <div className="flex items-center gap-4 text-xs text-fossil-ivory/40 font-display">
            <span>💡 提示：使用地质锤挖掘，用刷子清理化石</span>
            <span className="w-px h-4 bg-fossil-ivory/20" />
            <span>🎯 将碎片拖拽到拼接台正确位置</span>
          </div>
          <div className="text-xs text-fossil-ivory/30 font-display tracking-wider">
            探索史前世界 · Discover Prehistoric World
          </div>
        </footer>
      </div>

      <InfoPanel />
    </div>
  );
}
