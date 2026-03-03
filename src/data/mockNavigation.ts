import { NavigationResult, Location, PathSegment } from '@/types/airport';
import { terminalLayouts } from './terminalLayouts';

function getCenter(loc: Location): { x: number; y: number } {
  return { x: loc.x + loc.width / 2, y: loc.y + loc.height / 2 };
}

function distance(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

export function findRoute(terminalId: string, destinationId: string): NavigationResult | null {
  const layout = terminalLayouts[terminalId];
  if (!layout) return null;

  const entrance = layout.locations.find((l) => l.id === 'entrance');
  const destination = layout.locations.find((l) => l.id === destinationId);
  if (!entrance || !destination) return null;
  if (destinationId === 'entrance') return null;

  // Build path through intermediate nodes
  const pathPoints: { x: number; y: number }[] = [];
  const order = ['entrance', 'checkin', 'immigration', 'security'];

  // Walk through the sequential path until we reach the destination or a branch
  for (const nodeId of order) {
    const loc = layout.locations.find((l) => l.id === nodeId);
    if (loc) {
      pathPoints.push(getCenter(loc));
    }
    if (nodeId === destinationId) break;
    // Check if destination branches from this node
    const segment = layout.paths.find(
      (p) => (p.from === nodeId && p.to === destinationId) || (p.to === nodeId && p.from === destinationId)
    );
    if (segment) {
      if (segment.waypoints) {
        pathPoints.push(...segment.waypoints);
      }
      pathPoints.push(getCenter(destination));
      break;
    }
  }

  // If we didn't reach the destination, just draw a direct line
  if (pathPoints.length > 0 && pathPoints[pathPoints.length - 1].x !== getCenter(destination).x) {
    pathPoints.push(getCenter(destination));
  }

  // Calculate mock distance
  let totalDist = 0;
  for (let i = 1; i < pathPoints.length; i++) {
    totalDist += distance(pathPoints[i - 1], pathPoints[i]);
  }

  const distanceMeters = Math.round(totalDist * 0.5); // scale factor
  const walkingTimeMinutes = Math.round(distanceMeters / 80); // ~80m/min walking speed

  return {
    fromId: 'entrance',
    toId: destinationId,
    path: pathPoints,
    distanceMeters: Math.max(distanceMeters, 50),
    walkingTimeMinutes: Math.max(walkingTimeMinutes, 1),
  };
}
