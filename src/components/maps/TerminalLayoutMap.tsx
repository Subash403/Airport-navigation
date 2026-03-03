import { motion } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAirport } from '@/contexts/AirportContext';
import { terminalLayouts } from '@/data/terminalLayouts';
import { terminals, getLocationColor } from '@/data/airportData';
import { findRoute } from '@/data/mockNavigation';
import { SvgTooltip } from './SvgTooltip';
import { MapControls } from './MapControls';
import { ArrowLeft } from 'lucide-react';

export function TerminalLayoutMap() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { zoom, navigationResult, setNavigationResult, selectedLocationId, setSelectedLocationId } = useAirport();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredPos, setHoveredPos] = useState<{ x: number; y: number; name: string; type: string } | null>(null);

  const layout = id ? terminalLayouts[id] : null;
  const terminal = id ? terminals.find((t) => t.id === id) : null;

  const pathString = useMemo(() => {
    if (!navigationResult) return '';
    return navigationResult.path.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  }, [navigationResult]);

  useEffect(() => {
    setNavigationResult(null);
    setSelectedLocationId(null);
  }, [id]);

  const handleLocationClick = (locationId: string) => {
    if (!id || locationId === 'entrance') return;
    setSelectedLocationId(locationId);
    const result = findRoute(id, locationId);
    setNavigationResult(result);
  };

  if (!layout || !terminal) return null;

  const vw = 820;
  const vh = 620;
  const ox = (vw - vw / zoom) / 2;
  const oy = (vh - vh / zoom) / 2;
  const viewBox = `${ox} ${oy} ${vw / zoom} ${vh / zoom}`;

  const catColor = terminal.category === 'domestic' ? 'hsl(150, 65%, 45%)' : 'hsl(270, 65%, 60%)';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="w-full h-full relative"
    >
      <MapControls />

      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        onClick={() => {
          setNavigationResult(null);
          setSelectedLocationId(null);
          navigate('/');
        }}
        className="absolute top-4 left-4 z-10 glass-card rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-sm text-foreground hover:text-primary transition-all duration-300 group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
        <span className="font-medium">Back</span>
      </motion.button>

      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="absolute top-0 left-0 w-80 h-80 bg-[radial-gradient(circle_at_top_left,hsla(200,85%,55%,0.03),transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[radial-gradient(circle_at_bottom_right,hsla(270,65%,60%,0.03),transparent_70%)]" />
      </div>

      <svg viewBox={viewBox} className="w-full h-full" style={{ background: 'hsl(222, 28%, 5%)' }}>
        <defs>
          <pattern id="tgrid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="hsla(200, 30%, 30%, 0.05)" strokeWidth="0.5" />
          </pattern>
          <filter id="loc-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="path-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <rect width={vw} height={vh} fill="url(#tgrid)" />

        {/* Terminal boundary */}
        <rect x={60} y={40} width={700} height={560} rx={20}
          fill="none" stroke={catColor} strokeOpacity={0.1} strokeWidth={1.5} strokeDasharray="10 8"
        />

        {/* Header */}
        <text x={410} y={28} textAnchor="middle" fill={catColor} fontSize={11} fontWeight={700} fillOpacity={0.5} letterSpacing={3}>
          {terminal.name.toUpperCase()} — {terminal.category === 'domestic' ? 'DOMESTIC' : 'INTERNATIONAL'}
        </text>
        {terminal.tagline && (
          <text x={410} y={610} textAnchor="middle" fill={catColor} fontSize={8} fontWeight={500} fillOpacity={0.3} letterSpacing={2}>
            {terminal.tagline?.toUpperCase()}
          </text>
        )}

        {/* Walking paths (background) */}
        {layout.paths.map((seg, i) => {
          const fromLoc = layout.locations.find((l) => l.id === seg.from);
          const toLoc = layout.locations.find((l) => l.id === seg.to);
          if (!fromLoc || !toLoc) return null;
          const fx = fromLoc.x + fromLoc.width / 2;
          const fy = fromLoc.y + fromLoc.height / 2;
          const tx = toLoc.x + toLoc.width / 2;
          const ty = toLoc.y + toLoc.height / 2;

          let d: string;
          if (seg.waypoints && seg.waypoints.length > 0) {
            d = `M ${fx} ${fy} ` + seg.waypoints.map((w) => `L ${w.x} ${w.y}`).join(' ') + ` L ${tx} ${ty}`;
          } else {
            d = `M ${fx} ${fy} L ${tx} ${ty}`;
          }

          return (
            <path key={i} d={d} fill="none" stroke="hsla(200, 30%, 50%, 0.1)" strokeWidth={1} strokeDasharray="4 4" />
          );
        })}

        {/* Navigation path */}
        {navigationResult && pathString && (
          <>
            <path d={pathString} fill="none" stroke="hsla(0, 75%, 55%, 0.15)" strokeWidth={8}
              strokeLinecap="round" strokeLinejoin="round" filter="url(#path-glow)"
            />
            <path d={pathString} fill="none" stroke="hsl(0, 75%, 55%)" strokeWidth={2.5}
              strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray={1500} strokeDashoffset={1500}
              className="animate-draw-path"
              style={{ '--path-length': '1500' } as React.CSSProperties}
            />
          </>
        )}

        {/* Locations */}
        {layout.locations.map((loc) => {
          const color = getLocationColor(loc.type);
          const isHovered = hoveredId === loc.id;
          const isSelected = selectedLocationId === loc.id;
          const isEntrance = loc.id === 'entrance';

          return (
            <g
              key={loc.id}
              onClick={() => handleLocationClick(loc.id)}
              onMouseEnter={() => {
                setHoveredId(loc.id);
                setHoveredPos({ x: loc.x + loc.width / 2, y: loc.y, name: loc.name, type: loc.type });
              }}
              onMouseLeave={() => { setHoveredId(null); setHoveredPos(null); }}
              className={isEntrance ? 'cursor-default' : 'cursor-pointer'}
            >
              {(isSelected || isHovered) && (
                <rect x={loc.x - 4} y={loc.y - 4} width={loc.width + 8} height={loc.height + 8} rx={10}
                  fill="none" stroke={color} strokeOpacity={isSelected ? 0.25 : 0.15} strokeWidth={1}
                />
              )}
              <rect x={loc.x} y={loc.y} width={loc.width} height={loc.height} rx={8}
                fill={color} fillOpacity={isSelected ? 0.3 : isHovered ? 0.2 : 0.08}
                stroke={color} strokeOpacity={isSelected ? 0.9 : isHovered ? 0.7 : 0.35}
                strokeWidth={isSelected ? 2 : isHovered ? 1.5 : 0.8}
                filter={isSelected ? 'url(#loc-glow)' : undefined}
                style={{ transition: 'all 0.3s ease' }}
              />
              <text x={loc.x + loc.width / 2} y={loc.y + loc.height / 2 + 3} textAnchor="middle"
                fill="hsl(210, 40%, 94%)" fillOpacity={isHovered || isSelected ? 1 : 0.85}
                fontSize={7.5} fontWeight={600} letterSpacing={0.3}
              >
                {loc.name}
              </text>
            </g>
          );
        })}

        {/* Destination marker */}
        {navigationResult && selectedLocationId && (() => {
          const dest = layout.locations.find((l) => l.id === selectedLocationId);
          if (!dest) return null;
          const cx = dest.x + dest.width / 2;
          const cy = dest.y + dest.height / 2;
          return (
            <g>
              <circle cx={cx} cy={cy} r={5} fill="none" stroke="hsl(0, 75%, 55%)" strokeWidth={1.5} opacity={0.5}>
                <animate attributeName="r" values="5;18" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <circle cx={cx} cy={cy} r={5} fill="none" stroke="hsl(0, 75%, 55%)" strokeWidth={1} opacity={0.3}>
                <animate attributeName="r" values="5;25" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx={cx} cy={cy} r={4} fill="hsl(0, 75%, 55%)" opacity={0.9}>
                <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </g>
          );
        })()}

        {hoveredPos && (
          <SvgTooltip x={hoveredPos.x} y={hoveredPos.y} name={hoveredPos.name} type={hoveredPos.type} visible />
        )}
      </svg>
    </motion.div>
  );
}
