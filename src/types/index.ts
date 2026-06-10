export type ToolType = 'hammer' | 'brush';

export interface FossilPiece {
  id: string;
  name: string;
  creatureId: string;
  svgPath: string;
  svgTransform?: string;
  gridPosition: { row: number; col: number };
  layerDepth: number;
  color: string;
}

export interface FossilCreature {
  id: string;
  name: string;
  chineseName: string;
  era: string;
  period: string;
  description: string;
  image: string;
  pieces: FossilPiece[];
  gridSize: { rows: number; cols: number };
}

export interface SoilLayer {
  id: string;
  name: string;
  colors: string[];
  depth: number;
  era: string;
}

export interface ExcavationSpot {
  id: string;
  x: number;
  y: number;
  layerId: string;
  pieceId: string | null;
  excavated: boolean;
  cleaned: boolean;
}

export interface GameState {
  currentTool: ToolType;
  collectedPieces: string[];
  placedPieces: Record<string, boolean>;
  completedCreatures: string[];
  currentCreatureId: string;
  excavationSpots: ExcavationSpot[];
  showInfoPanel: boolean;
}
