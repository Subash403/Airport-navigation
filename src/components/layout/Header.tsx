import { useAirport } from '@/contexts/AirportContext';
import { Plane, Radio, Globe, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

export function Header() {
  const { viewFilter, setViewFilter } = useAirport();
  const location = useLocation();
  const navigate = useNavigate();
  const isTerminalView = location.pathname.startsWith('/terminal');

  const isDomestic = viewFilter === 'domestic';
  const isInternational = viewFilter === 'international';

  return (
    <header className="h-16 flex items-center justify-between px-6 glass-strong border-b border-border/30 z-20 relative overflow-hidden">
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="flex items-center gap-4">
        <motion.div
          className="relative"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center relative overflow-hidden">
            <Plane className="w-5 h-5 text-primary relative z-10" />
            <div className="absolute inset-0 bg-primary/5 animate-pulse" />
          </div>
        </motion.div>

        <div className="flex flex-col">
          <h1 className="text-base font-bold tracking-wide text-gradient-primary leading-tight">
            SMART AIRPORT
          </h1>
          <div className="flex items-center gap-1.5">
            <Radio className="w-2.5 h-2.5 text-airport-domestic" />
            <span className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase">
              Navigation System
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {isTerminalView && (
          <motion.button
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg transition-all text-muted-foreground hover:text-foreground hover:bg-secondary/50 mr-2"
          >
            <Home className="w-3.5 h-3.5" />
            Overview
          </motion.button>
        )}

        <div className="flex items-center gap-1 p-1 rounded-xl bg-secondary/40 border border-border/30">
          <button
            onClick={() => setViewFilter(viewFilter === 'all' ? 'domestic' : viewFilter === 'domestic' ? 'all' : 'domestic')}
            className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${
              isDomestic
                ? 'bg-airport-domestic/15 text-airport-domestic shadow-[0_0_12px_hsla(150,65%,45%,0.15)] border border-airport-domestic/25'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Home className="w-3 h-3" />
            Domestic
          </button>
          <button
            onClick={() => setViewFilter(viewFilter === 'all' ? 'international' : viewFilter === 'international' ? 'all' : 'international')}
            className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${
              isInternational
                ? 'bg-airport-international/15 text-airport-international shadow-[0_0_12px_hsla(270,65%,60%,0.15)] border border-airport-international/25'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Globe className="w-3 h-3" />
            International
          </button>
        </div>
      </div>
    </header>
  );
}
