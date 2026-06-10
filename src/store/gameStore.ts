import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ToolType, ExcavationSpot, GameState } from '@/types';
import { soilLayers } from '@/data/layers';
import { creatures, getPieceById } from '@/data/creatures';

const generateExcavationSpots = (): ExcavationSpot[] => {
  const spots: ExcavationSpot[] = [];
  const allPieces = creatures.flatMap((c) => c.pieces);
  const piecePositions = new Map<string, { x: number; y: number; layerId: string }>();

  allPieces.forEach((piece) => {
    const layer = soilLayers.find((l) => l.depth === piece.layerDepth) || soilLayers[0];
    const layerIndex = soilLayers.findIndex((l) => l.id === layer.id);
    const yMin = layerIndex * 15 + 5;
    const yMax = yMin + 12;
    const x = Math.random() * 70 + 10;
    const y = yMin + Math.random() * (yMax - yMin);
    piecePositions.set(piece.id, { x, y, layerId: layer.id });
  });

  for (let i = 0; i < 20; i++) {
    const layerIndex = Math.floor(Math.random() * soilLayers.length);
    const layer = soilLayers[layerIndex];
    const yMin = layerIndex * 15 + 5;
    const yMax = yMin + 12;
    const x = Math.random() * 70 + 10;
    const y = yMin + Math.random() * (yMax - yMin);

    const assignedPiece = allPieces.find(
      (p) =>
        !spots.some((s) => s.pieceId === p.id) &&
        piecePositions.get(p.id)?.layerId === layer.id
    );

    spots.push({
      id: `spot-${i}`,
      x,
      y,
      layerId: layer.id,
      pieceId: assignedPiece ? assignedPiece.id : null,
      excavated: false,
      cleaned: false,
    });
  }

  return spots;
};

interface GameActions {
  setTool: (tool: ToolType) => void;
  excavateSpot: (spotId: string) => boolean;
  cleanSpot: (spotId: string) => boolean;
  collectPiece: (pieceId: string) => void;
  placePiece: (pieceId: string, isCorrect: boolean) => void;
  removePlacedPiece: (pieceId: string) => void;
  setCurrentCreature: (creatureId: string) => void;
  setShowInfoPanel: (show: boolean) => void;
  resetGame: () => void;
  isPiecePlaced: (pieceId: string) => boolean;
  isCreatureComplete: (creatureId: string) => boolean;
}

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      currentTool: 'hammer',
      collectedPieces: [],
      placedPieces: {},
      completedCreatures: [],
      currentCreatureId: 'mammoth',
      excavationSpots: generateExcavationSpots(),
      showInfoPanel: false,

      setTool: (tool) => set({ currentTool: tool }),

      excavateSpot: (spotId) => {
        const state = get();
        const spot = state.excavationSpots.find((s) => s.id === spotId);
        if (!spot || spot.excavated || state.currentTool !== 'hammer') return false;

        set({
          excavationSpots: state.excavationSpots.map((s) =>
            s.id === spotId ? { ...s, excavated: true } : s
          ),
        });
        return true;
      },

      cleanSpot: (spotId) => {
        const state = get();
        const spot = state.excavationSpots.find((s) => s.id === spotId);
        if (!spot || !spot.excavated || spot.cleaned || state.currentTool !== 'brush')
          return false;

        set({
          excavationSpots: state.excavationSpots.map((s) =>
            s.id === spotId ? { ...s, cleaned: true } : s
          ),
        });

        if (spot.pieceId && !state.collectedPieces.includes(spot.pieceId)) {
          setTimeout(() => {
            get().collectPiece(spot.pieceId!);
          }, 500);
        }
        return true;
      },

      collectPiece: (pieceId) => {
        const state = get();
        if (state.collectedPieces.includes(pieceId)) return;
        set({ collectedPieces: [...state.collectedPieces, pieceId] });
      },

      placePiece: (pieceId, isCorrect) => {
        const state = get();
        set({
          placedPieces: { ...state.placedPieces, [pieceId]: isCorrect },
        });

        const result = getPieceById(pieceId);
        if (result && isCorrect) {
          const { creature } = result;
          if (get().isCreatureComplete(creature.id)) {
            if (!get().completedCreatures.includes(creature.id)) {
              set({
                completedCreatures: [...get().completedCreatures, creature.id],
                showInfoPanel: true,
              });
            }
          }
        }
      },

      removePlacedPiece: (pieceId) => {
        const state = get();
        const newPlaced = { ...state.placedPieces };
        delete newPlaced[pieceId];
        set({ placedPieces: newPlaced });
      },

      setCurrentCreature: (creatureId) => set({ currentCreatureId: creatureId }),

      setShowInfoPanel: (show) => set({ showInfoPanel: show }),

      resetGame: () =>
        set({
          currentTool: 'hammer',
          collectedPieces: [],
          placedPieces: {},
          completedCreatures: [],
          currentCreatureId: 'mammoth',
          excavationSpots: generateExcavationSpots(),
          showInfoPanel: false,
        }),

      isPiecePlaced: (pieceId) => {
        return !!get().placedPieces[pieceId];
      },

      isCreatureComplete: (creatureId) => {
        const creature = creatures.find((c) => c.id === creatureId);
        if (!creature) return false;
        return creature.pieces.every((p) => get().placedPieces[p.id]);
      },
    }),
    {
      name: 'paleontology-game-storage',
      partialize: (state) => ({
        collectedPieces: state.collectedPieces,
        placedPieces: state.placedPieces,
        completedCreatures: state.completedCreatures,
        excavationSpots: state.excavationSpots,
        currentCreatureId: state.currentCreatureId,
      }),
    }
  )
);
