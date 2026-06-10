import { useGameStore } from '@/store/gameStore';
import { ToolType } from '@/types';

const tools: { id: ToolType; name: string; icon: string; description: string }[] = [
  {
    id: 'hammer',
    name: '地质锤',
    icon: '🔨',
    description: '敲碎岩石，发掘化石',
  },
  {
    id: 'brush',
    name: '清理刷',
    icon: '🖌️',
    description: '清理尘土，显现化石',
  },
];

export default function ToolBar() {
  const { currentTool, setTool, resetGame } = useGameStore();

  return (
    <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-soil-dark/90 to-soil-surface/90 rounded-xl border border-sand/30 backdrop-blur-sm shadow-xl">
      <span className="font-display text-sm text-fossil-ivory/80 mr-2 tracking-wider">
        工具：
      </span>
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => setTool(tool.id)}
          className={`group relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
            currentTool === tool.id
              ? 'bg-gradient-to-br from-sand to-sand-dark text-soil-dark shadow-lg scale-105'
              : 'bg-black/30 text-fossil-ivory hover:bg-black/50 hover:scale-102'
          }`}
        >
          <span className="text-xl">{tool.icon}</span>
          <span className="font-display text-sm font-semibold">{tool.name}</span>

          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black/90 rounded-lg text-xs text-fossil-ivory whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
            {tool.description}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90" />
          </div>
        </button>
      ))}

      <div className="w-px h-8 bg-sand/30 mx-2" />

      <button
        onClick={resetGame}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-900/40 text-red-200 hover:bg-red-900/60 transition-all text-sm font-display"
      >
        <span>🔄</span>
        <span>重置</span>
      </button>
    </div>
  );
}
