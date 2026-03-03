export type ZoneType =
  | 'terminal'
  | 'metro'
  | 'parking'
  | 'dropoff'
  | 'exit-gate'
  | 'entrance'
  | 'checkin'
  | 'security'
  | 'immigration'
  | 'boarding-gate'
  | 'shop'
  | 'dutyfree'
  | 'food-court'
  | 'lounge'
  | 'currency-exchange'
  | 'restroom';

export type TerminalCategory = 'domestic' | 'international';
export type TerminalShape = 'rect' | 'hexagon' | 'rounded' | 'diamond';

export interface Zone {
  id: string;
  name: string;
  type: ZoneType;
  x: number;
  y: number;
  width: number;
  height: number;
  category?: TerminalCategory;
}

export interface Terminal extends Zone {
  type: 'terminal';
  category: TerminalCategory;
  shape?: TerminalShape;
  gates?: number;
  tagline?: string;
}

export interface Location {
  id: string;
  name: string;
  type: ZoneType;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PathSegment {
  from: string;
  to: string;
  waypoints?: { x: number; y: number }[];
}

export interface TerminalLayout {
  terminalId: string;
  locations: Location[];
  paths: PathSegment[];
}

export interface NavigationResult {
  fromId: string;
  toId: string;
  path: { x: number; y: number }[];
  distanceMeters: number;
  walkingTimeMinutes: number;
}

export interface Road {
  from: string;
  to: string;
  points: { x: number; y: number }[];
}
