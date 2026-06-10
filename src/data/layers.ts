import { SoilLayer } from '@/types';

export const soilLayers: SoilLayer[] = [
  {
    id: 'layer-1',
    name: '表层土壤',
    colors: ['#8B7355', '#A0826D', '#6B5344'],
    depth: 0,
    era: '现代',
  },
  {
    id: 'layer-2',
    name: '晚更新世沉积层',
    colors: ['#C4A35A', '#D4B87A', '#B08B3D'],
    depth: 1,
    era: '更新世',
  },
  {
    id: 'layer-3',
    name: '中新世砂岩层',
    colors: ['#D2691E', '#CD853F', '#B8860B'],
    depth: 2,
    era: '中新世',
  },
  {
    id: 'layer-4',
    name: '始新世泥岩层',
    colors: ['#5C4033', '#704214', '#4A3728'],
    depth: 3,
    era: '始新世',
  },
  {
    id: 'layer-5',
    name: '白垩纪石灰岩层',
    colors: ['#808080', '#A9A9A9', '#696969'],
    depth: 4,
    era: '白垩纪',
  },
  {
    id: 'layer-6',
    name: '侏罗纪页岩层',
    colors: ['#4A4A6A', '#5C5C8A', '#3A3A5A'],
    depth: 5,
    era: '侏罗纪',
  },
];
