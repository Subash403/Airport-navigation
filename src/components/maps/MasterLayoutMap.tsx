import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAirport } from '@/contexts/AirportContext';
import { terminals, externalZones, roads, getZoneColor } from '@/data/airportData';
import { SvgTooltip } from './SvgTooltip';
import { MapControls } from './MapControls';
import { MapLegend } from './MapLegend';

export function MasterLayoutMap() {
  const navigate = useNavigate();
  const { viewFilter, zoom } = useAirport();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredPos, setHoveredPos] = useState<{ x: number; y: number; name: string; type: string } | null>(null);

  const vw = 1100;
  const vh = 700;
  const ox = (vw - vw / zoom) / 2;
  const oy = (vh - vh / zoom) / 2;
  const viewBox = `${ox} ${oy} ${vw / zoom} ${vh / zoom}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="w-full h-full relative"
    >
      <MapControls />
      <MapLegend />

      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[radial-gradient(circle_at_top_left,hsla(200,85%,55%,0.04),transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[radial-gradient(circle_at_bottom_right,hsla(270,65%,60%,0.04),transparent_70%)]" />
      </div>

      <svg viewBox={viewBox} className="w-full h-full" style={{ background: 'hsl(222, 28%, 5%)' }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsla(200, 30%, 30%, 0.05)" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="domestic-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsla(150, 65%, 45%, 0.12)" />
            <stop offset="100%" stopColor="hsla(150, 65%, 45%, 0)" />
          </radialGradient>
          <radialGradient id="intl-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsla(270, 65%, 60%, 0.12)" />
            <stop offset="100%" stopColor="hsla(270, 65%, 60%, 0)" />
          </radialGradient>
          <filter id="terminal-glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="runway-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsla(200, 20%, 30%, 0)" />
            <stop offset="20%" stopColor="hsla(200, 20%, 30%, 0.5)" />
            <stop offset="80%" stopColor="hsla(200, 20%, 30%, 0.5)" />
            <stop offset="100%" stopColor="hsla(200, 20%, 30%, 0)" />
          </linearGradient>
        </defs>

        <rect width={vw} height={vh} fill="url(#grid)" />

        {/* ── Runways ── */}
        <g opacity={0.6}>
          {/* Runway 1 */}
          <rect x={80} y={620} width={950} height={8} rx={4} fill="hsla(200, 15%, 25%, 0.5)" />
          <line x1={100} y1={624} x2={1010} y2={624} stroke="hsla(45, 80%, 60%, 0.3)" strokeWidth={1} strokeDasharray="20 15" />
          <text x={90} y={618} fill="hsla(200, 30%, 50%, 0.4)" fontSize={7} fontWeight={600}>RWY 09L/27R</text>
          {/* Runway 2 */}
          <rect x={80} y={660} width={950} height={8} rx={4} fill="hsla(200, 15%, 25%, 0.4)" />
          <line x1={100} y1={664} x2={1010} y2={664} stroke="hsla(45, 80%, 60%, 0.25)" strokeWidth={1} strokeDasharray="20 15" />
          <text x={90} y={656} fill="hsla(200, 30%, 50%, 0.35)" fontSize={7} fontWeight={600}>RWY 09R/27L</text>
          {/* Runway lights */}
          {Array.from({ length: 20 }).map((_, i) => (
            <g key={`rl-${i}`}>
              <circle cx={120 + i * 45} cy={616} r={1.2} fill="hsla(45, 90%, 60%, 0.5)">
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur={`${1.5 + (i % 3) * 0.3}s`} repeatCount="indefinite" />
              </circle>
              <circle cx={120 + i * 45} cy={672} r={1.2} fill="hsla(45, 90%, 60%, 0.4)">
                <animate attributeName="opacity" values="0.3;0.7;0.3" dur={`${1.8 + (i % 3) * 0.2}s`} repeatCount="indefinite" />
              </circle>
            </g>
          ))}
        </g>

        {/* ── Taxiways ── */}
        <g opacity={0.3}>
          <line x1={250} y1={520} x2={250} y2={620} stroke="hsla(150, 40%, 50%, 0.4)" strokeWidth={3} strokeDasharray="6 4" />
          <line x1={550} y1={520} x2={550} y2={620} stroke="hsla(150, 40%, 50%, 0.4)" strokeWidth={3} strokeDasharray="6 4" />
          <line x1={850} y1={520} x2={850} y2={620} stroke="hsla(150, 40%, 50%, 0.4)" strokeWidth={3} strokeDasharray="6 4" />
          <text x={255} y={575} fill="hsla(150, 40%, 50%, 0.4)" fontSize={7} fontWeight={600}>A</text>
          <text x={555} y={575} fill="hsla(150, 40%, 50%, 0.4)" fontSize={7} fontWeight={600}>B</text>
          <text x={855} y={575} fill="hsla(150, 40%, 50%, 0.4)" fontSize={7} fontWeight={600}>C</text>
        </g>

        {/* ── Control Tower indicator ── */}
        <g opacity={0.5}>
          <circle cx={550} cy={100} r={12} fill="none" stroke="hsla(200, 85%, 55%, 0.3)" strokeWidth={1}>
            <animate attributeName="r" values="12;20;12" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx={550} cy={100} r={4} fill="hsla(200, 85%, 55%, 0.5)" />
          <text x={550} y={82} textAnchor="middle" fill="hsla(200, 85%, 55%, 0.5)" fontSize={7} fontWeight={600} letterSpacing={1}>ATC TOWER</text>
        </g>

        {/* Zone region backgrounds */}
        <ellipse cx={300} cy={340} rx={200} ry={150} fill="url(#domestic-glow)" opacity={viewFilter === 'international' ? 0.1 : 0.6} style={{ transition: 'opacity 0.5s' }} />
        <ellipse cx={810} cy={340} rx={200} ry={150} fill="url(#intl-glow)" opacity={viewFilter === 'domestic' ? 0.1 : 0.6} style={{ transition: 'opacity 0.5s' }} />

        {/* ── Roads/Paths ── */}
        {roads.map((road, i) => {
          const points = road.points.map((p) => `${p.x},${p.y}`).join(' ');
          return (
            <polyline key={i} points={points} fill="none" stroke="hsla(200, 40%, 50%, 0.15)" strokeWidth={1.5} strokeDasharray="8 5" />
          );
        })}

        {/* ── External Zones ── */}
        {externalZones.map((zone) => {
          const isHovered = hoveredId === zone.id;
          const color = getZoneColor(zone.type);
          return (
            <g
              key={zone.id}
              onMouseEnter={() => { setHoveredId(zone.id); setHoveredPos({ x: zone.x + zone.width / 2, y: zone.y, name: zone.name, type: zone.type }); }}
              onMouseLeave={() => { setHoveredId(null); setHoveredPos(null); }}
              className="cursor-pointer"
            >
              <rect x={zone.x} y={zone.y} width={zone.width} height={zone.height} rx={8}
                fill={color} fillOpacity={isHovered ? 0.2 : 0.08}
                stroke={color} strokeOpacity={isHovered ? 0.8 : 0.35} strokeWidth={isHovered ? 1.5 : 0.8}
                style={{ transition: 'all 0.3s ease' }}
              />
              <text x={zone.x + zone.width / 2} y={zone.y + zone.height / 2 + 4} textAnchor="middle"
                fill={color} fillOpacity={isHovered ? 1 : 0.7} fontSize={8} fontWeight={600} letterSpacing={0.5}
                style={{ transition: 'fill-opacity 0.3s' }}
              >
                {zone.name}
              </text>
            </g>
          );
        })}

        {/* ── Terminals ── */}
        {terminals.map((t) => {
          const dimmed = viewFilter !== 'all' && t.category !== viewFilter;
          const color = t.category === 'domestic' ? 'hsl(150, 65%, 45%)' : 'hsl(270, 65%, 60%)';
          const isHovered = hoveredId === t.id;
          const shape = t.shape || 'rect';

          return (
            <g
              key={t.id}
              onClick={() => navigate(`/terminal/${t.id}`)}
              onMouseEnter={() => { setHoveredId(t.id); setHoveredPos({ x: t.x + t.width / 2, y: t.y, name: t.name, type: t.category }); }}
              onMouseLeave={() => { setHoveredId(null); setHoveredPos(null); }}
              className="cursor-pointer"
              opacity={dimmed ? 0.15 : 1}
              style={{ transition: 'opacity 0.5s ease' }}
            >
              {/* Outer glow */}
              {isHovered && (
                shape === 'hexagon' ? (
                  <polygon
                    points={hexPoints(t.x + t.width / 2, t.y + t.height / 2, Math.max(t.width, t.height) / 2 + 8)}
                    fill="none" stroke={color} strokeOpacity={0.15} strokeWidth={1}
                  />
                ) : shape === 'rounded' ? (
                  <rect x={t.x - 6} y={t.y - 6} width={t.width + 12} height={t.height + 12} rx={t.height / 2 + 6}
                    fill="none" stroke={color} strokeOpacity={0.15} strokeWidth={1}
                  />
                ) : shape === 'diamond' ? (
                  <polygon
                    points={diamondPoints(t.x + t.width / 2, t.y + t.height / 2, t.width / 2 + 8, t.height / 2 + 8)}
                    fill="none" stroke={color} strokeOpacity={0.15} strokeWidth={1}
                  />
                ) : (
                  <rect x={t.x - 6} y={t.y - 6} width={t.width + 12} height={t.height + 12} rx={14}
                    fill="none" stroke={color} strokeOpacity={0.15} strokeWidth={1}
                  />
                )
              )}

              {/* Main shape */}
              {shape === 'hexagon' ? (
                <polygon
                  points={hexPoints(t.x + t.width / 2, t.y + t.height / 2, Math.max(t.width, t.height) / 2)}
                  fill={color} fillOpacity={isHovered ? 0.25 : 0.1}
                  stroke={color} strokeOpacity={isHovered ? 0.9 : 0.45} strokeWidth={isHovered ? 2 : 1}
                  filter={isHovered ? 'url(#terminal-glow)' : undefined}
                  style={{ transition: 'all 0.3s ease' }}
                />
              ) : shape === 'rounded' ? (
                <rect x={t.x} y={t.y} width={t.width} height={t.height} rx={t.height / 2}
                  fill={color} fillOpacity={isHovered ? 0.25 : 0.1}
                  stroke={color} strokeOpacity={isHovered ? 0.9 : 0.45} strokeWidth={isHovered ? 2 : 1}
                  filter={isHovered ? 'url(#terminal-glow)' : undefined}
                  style={{ transition: 'all 0.3s ease' }}
                />
              ) : shape === 'diamond' ? (
                <polygon
                  points={diamondPoints(t.x + t.width / 2, t.y + t.height / 2, t.width / 2, t.height / 2)}
                  fill={color} fillOpacity={isHovered ? 0.25 : 0.1}
                  stroke={color} strokeOpacity={isHovered ? 0.9 : 0.45} strokeWidth={isHovered ? 2 : 1}
                  filter={isHovered ? 'url(#terminal-glow)' : undefined}
                  style={{ transition: 'all 0.3s ease' }}
                />
              ) : (
                <rect x={t.x} y={t.y} width={t.width} height={t.height} rx={10}
                  fill={color} fillOpacity={isHovered ? 0.25 : 0.1}
                  stroke={color} strokeOpacity={isHovered ? 0.9 : 0.45} strokeWidth={isHovered ? 2 : 1}
                  filter={isHovered ? 'url(#terminal-glow)' : undefined}
                  style={{ transition: 'all 0.3s ease' }}
                />
              )}

              {/* Terminal ID */}
              <text x={t.x + t.width / 2} y={t.y + t.height / 2 - 3} textAnchor="middle"
                fill="hsl(210, 40%, 94%)" fontSize={16} fontWeight={800} letterSpacing={1}
              >
                {t.id}
              </text>
              {/* Category label */}
              <text x={t.x + t.width / 2} y={t.y + t.height / 2 + 13} textAnchor="middle"
                fill={color} fontSize={7} fontWeight={600} letterSpacing={1.5}
              >
                {t.category === 'domestic' ? 'DOMESTIC' : "INT'L"}
              </text>
              {/* Gate count */}
              <text x={t.x + t.width / 2} y={t.y + t.height / 2 + 23} textAnchor="middle"
                fill={color} fillOpacity={0.5} fontSize={6} fontWeight={500}
              >
                {t.gates} Gates
              </text>
              {/* Status dot */}
              {!dimmed && (
                <circle cx={t.x + t.width - 8} cy={t.y + 8} r={2.5} fill={color} opacity={0.8}>
                  <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          );
        })}

        {/* Section Labels */}
        <text x={300} y={175} textAnchor="middle" fill="hsla(150, 65%, 45%, 0.35)" fontSize={11} fontWeight={700} letterSpacing={4}>
          DOMESTIC WING
        </text>
        <text x={810} y={175} textAnchor="middle" fill="hsla(270, 65%, 60%, 0.35)" fontSize={11} fontWeight={700} letterSpacing={4}>
          INTERNATIONAL WING
        </text>

        {/* ── Moving aircraft on runway (animated) ── */}
        <g opacity={0.4}>
          <polygon points="0,-5 -3,3 3,3" fill="hsla(200, 85%, 55%, 0.6)">
            <animateTransform attributeName="transform" type="translate" values="100,624;1010,624" dur="8s" repeatCount="indefinite" />
          </polygon>
        </g>

        {/* Tooltip */}
        {hoveredPos && (
          <SvgTooltip x={hoveredPos.x} y={hoveredPos.y} name={hoveredPos.name} type={hoveredPos.type} visible />
        )}
      </svg>
    </motion.div>
  );
}

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }).map((_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(' ');
}

function diamondPoints(cx: number, cy: number, rx: number, ry: number): string {
  return `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
}
