import { useAirport } from '@/contexts/AirportContext';
import { LocationList } from '@/components/navigation/LocationList';
import { NavigationInfoPanel } from '@/components/navigation/NavigationInfoPanel';
import { useParams } from 'react-router-dom';
import { terminalLayouts } from '@/data/terminalLayouts';
import { terminals } from '@/data/airportData';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Compass, Layers } from 'lucide-react';

export function Sidebar() {
  const { id } = useParams<{ id: string }>();
  const { navigationResult } = useAirport();
  const layout = id ? terminalLayouts[id] : null;
  const terminal = id ? terminals.find((t) => t.id === id) : null;

  return (
    <aside className="w-80 glass-strong border-r border-border/20 flex flex-col overflow-hidden relative">
      {/* Side glow line */}
      <div className="absolute top-0 right-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-transparent to-primary/10" />

      <div className="p-5 border-b border-border/20">
        <div className="flex items-center gap-3 mb-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            terminal
              ? terminal.category === 'domestic'
                ? 'bg-airport-domestic/10 border border-airport-domestic/20'
                : 'bg-airport-international/10 border border-airport-international/20'
              : 'bg-primary/10 border border-primary/20'
          }`}>
            {terminal ? (
              <MapPin className={`w-4 h-4 ${
                terminal.category === 'domestic' ? 'text-airport-domestic' : 'text-airport-international'
              }`} />
            ) : (
              <Compass className="w-4 h-4 text-primary" />
            )}
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wide text-foreground">
              {terminal ? terminal.name : 'Airport Overview'}
            </h2>
            {terminal && (
              <span className={`text-[10px] font-mono uppercase tracking-widest ${
                terminal.category === 'domestic' ? 'text-airport-domestic' : 'text-airport-international'
              }`}>
                {terminal.category}
              </span>
            )}
          </div>
        </div>

        {terminal && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`h-0.5 rounded-full mt-3 ${
              terminal.category === 'domestic'
                ? 'bg-gradient-to-r from-airport-domestic/60 to-transparent'
                : 'bg-gradient-to-r from-airport-international/60 to-transparent'
            }`}
          />
        )}
      </div>

      <AnimatePresence mode="wait">
        {layout && (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex-1 overflow-y-auto scrollbar-thin"
          >
            <LocationList locations={layout.locations} terminalId={id!} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {navigationResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="border-t border-border/20"
          >
            <NavigationInfoPanel />
          </motion.div>
        )}
      </AnimatePresence>

      {!layout && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="p-5 flex-1 flex flex-col justify-center"
        >
          <div className="glass-card rounded-xl p-5 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
              <Layers className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Select a terminal on the map to explore its interior layout and navigate between locations.
            </p>
            <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-muted-foreground/60 uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse" />
              Click to explore
            </div>
          </div>
        </motion.div>
      )}
    </aside>
  );
}
