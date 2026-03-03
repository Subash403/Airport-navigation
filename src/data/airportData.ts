import { Zone, Terminal, Road } from '@/types/airport';

export const terminals: Terminal[] = [
  // Domestic — each with unique shape and size
  { id: 'T1', name: 'Terminal 1', type: 'terminal', category: 'domestic', x: 160, y: 220, width: 120, height: 75, shape: 'rect', gates: 3, tagline: 'Regional Hub' },
  { id: 'T2', name: 'Terminal 2', type: 'terminal', category: 'domestic', x: 340, y: 200, width: 100, height: 80, shape: 'rounded', gates: 3, tagline: 'Express' },
  { id: 'T3', name: 'Terminal 3', type: 'terminal', category: 'domestic', x: 170, y: 360, width: 110, height: 70, shape: 'hexagon', gates: 3, tagline: 'Commuter' },
  { id: 'T4', name: 'Terminal 4', type: 'terminal', category: 'domestic', x: 340, y: 350, width: 100, height: 80, shape: 'diamond', gates: 3, tagline: 'Charter' },
  // International — different shapes/sizes
  { id: 'T5', name: 'Terminal 5', type: 'terminal', category: 'international', x: 660, y: 200, width: 130, height: 80, shape: 'rect', gates: 3, tagline: 'Long Haul' },
  { id: 'T6', name: 'Terminal 6', type: 'terminal', category: 'international', x: 860, y: 220, width: 100, height: 75, shape: 'hexagon', gates: 3, tagline: 'Premium' },
  { id: 'T7', name: 'Terminal 7', type: 'terminal', category: 'international', x: 670, y: 360, width: 110, height: 70, shape: 'rounded', gates: 3, tagline: 'Alliance' },
  { id: 'T8', name: 'Terminal 8', type: 'terminal', category: 'international', x: 860, y: 350, width: 100, height: 80, shape: 'diamond', gates: 3, tagline: 'Cargo+Pax' },
];

export const externalZones: Zone[] = [
  { id: 'metro', name: 'Metro Station', type: 'metro', x: 60, y: 500, width: 100, height: 50 },
  { id: 'parking-p1', name: 'Parking P1', type: 'parking', x: 220, y: 500, width: 100, height: 50 },
  { id: 'parking-p2', name: 'Parking P2', type: 'parking', x: 380, y: 500, width: 100, height: 50 },
  { id: 'dropoff', name: 'Drop-Off', type: 'dropoff', x: 540, y: 500, width: 100, height: 50 },
  { id: 'exit-a', name: 'Exit Gate A', type: 'exit-gate', x: 120, y: 120, width: 90, height: 42 },
  { id: 'exit-b', name: 'Exit Gate B', type: 'exit-gate', x: 360, y: 120, width: 90, height: 42 },
  { id: 'exit-c', name: 'Exit Gate C', type: 'exit-gate', x: 680, y: 120, width: 90, height: 42 },
  { id: 'exit-d', name: 'Exit Gate D', type: 'exit-gate', x: 900, y: 120, width: 90, height: 42 },
];

export const roads: Road[] = [
  // Metro → Parking
  { from: 'metro', to: 'parking-p1', points: [{ x: 160, y: 525 }, { x: 220, y: 525 }] },
  { from: 'parking-p1', to: 'parking-p2', points: [{ x: 320, y: 525 }, { x: 380, y: 525 }] },
  { from: 'parking-p2', to: 'dropoff', points: [{ x: 480, y: 525 }, { x: 540, y: 525 }] },
  // Parking → Terminals
  { from: 'parking-p1', to: 'T1', points: [{ x: 260, y: 500 }, { x: 220, y: 295 }] },
  { from: 'parking-p1', to: 'T3', points: [{ x: 270, y: 500 }, { x: 225, y: 430 }] },
  { from: 'parking-p2', to: 'T2', points: [{ x: 420, y: 500 }, { x: 390, y: 280 }] },
  { from: 'parking-p2', to: 'T4', points: [{ x: 430, y: 500 }, { x: 390, y: 430 }] },
  { from: 'dropoff', to: 'T5', points: [{ x: 600, y: 500 }, { x: 660, y: 280 }] },
  { from: 'dropoff', to: 'T7', points: [{ x: 610, y: 500 }, { x: 670, y: 430 }] },
  { from: 'dropoff', to: 'T6', points: [{ x: 620, y: 500 }, { x: 910, y: 295 }] },
  { from: 'dropoff', to: 'T8', points: [{ x: 630, y: 500 }, { x: 910, y: 430 }] },
  // Terminals → Exit Gates
  { from: 'T1', to: 'exit-a', points: [{ x: 200, y: 220 }, { x: 165, y: 162 }] },
  { from: 'T2', to: 'exit-b', points: [{ x: 390, y: 200 }, { x: 405, y: 162 }] },
  { from: 'T5', to: 'exit-c', points: [{ x: 720, y: 200 }, { x: 725, y: 162 }] },
  { from: 'T6', to: 'exit-d', points: [{ x: 910, y: 220 }, { x: 945, y: 162 }] },
];

export function getZoneColor(type: string): string {
  switch (type) {
    case 'terminal': return 'hsl(210, 70%, 50%)';
    case 'metro': return 'hsl(280, 60%, 55%)';
    case 'parking': return 'hsl(45, 80%, 50%)';
    case 'dropoff': return 'hsl(150, 60%, 45%)';
    case 'exit-gate': return 'hsl(0, 65%, 55%)';
    default: return 'hsl(210, 30%, 50%)';
  }
}

export function getLocationColor(type: string): string {
  switch (type) {
    case 'entrance': return 'hsl(150, 70%, 45%)';
    case 'checkin': return 'hsl(210, 70%, 50%)';
    case 'security': return 'hsl(0, 70%, 55%)';
    case 'immigration': return 'hsl(30, 80%, 50%)';
    case 'boarding-gate': return 'hsl(260, 60%, 55%)';
    case 'shop': return 'hsl(45, 80%, 50%)';
    case 'dutyfree': return 'hsl(320, 60%, 55%)';
    case 'food-court': return 'hsl(15, 75%, 50%)';
    case 'lounge': return 'hsl(180, 50%, 45%)';
    case 'currency-exchange': return 'hsl(55, 80%, 50%)';
    case 'restroom': return 'hsl(200, 40%, 55%)';
    default: return 'hsl(210, 30%, 50%)';
  }
}
