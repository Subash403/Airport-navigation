import { useAirport } from '@/contexts/AirportContext';
import { terminalLayouts } from '@/data/terminalLayouts';
import { useParams } from 'react-router-dom';
import { Navigation, Clock, Ruler, ArrowRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export function NavigationInfoPanel() {
  const { navigationResult } = useAirport();
  const { id } = useParams<{ id: string }>();

  if (!navigationResult || !id) return null;

  const layout = terminalLayouts[id];
  const dest = layout?.locations.find((l) => l.id === navigationResult.toId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-4 space-y-3"
    >
      <div className="flex items-center gap-2 text-primary">
        <Navigation className="w-3.5 h-3.5" />
        <h3 className="text-[10px] font-bold uppercase tracking-[0.15em]">Active Route</h3>
      </div>

      <div className="glass-card rounded-xl p-3.5 space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-airport-domestic" />
          <span className="text-xs text-muted-foreground">Entrance</span>
        </div>
        <div className="flex items-center gap-2 pl-0.5">
          <div className="w-px h-4 bg-border ml-[3px]" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-airport-path animate-pulse" />
          <span className="text-xs font-semibold text-foreground">{dest?.name || navigationResult.toId}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-3 text-center"
        >
          <Ruler className="w-3.5 h-3.5 mx-auto mb-1.5 text-primary/70" />
          <div className="text-base font-bold font-mono text-foreground">{navigationResult.distanceMeters}<span className="text-[10px] text-muted-foreground ml-0.5">m</span></div>
          <div className="text-[9px] text-muted-foreground uppercase tracking-wider mt-0.5">Distance</div>
        </motion.div>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-3 text-center"
        >
          <Clock className="w-3.5 h-3.5 mx-auto mb-1.5 text-primary/70" />
          <div className="text-base font-bold font-mono text-foreground">{navigationResult.walkingTimeMinutes}<span className="text-[10px] text-muted-foreground ml-0.5">min</span></div>
          <div className="text-[9px] text-muted-foreground uppercase tracking-wider mt-0.5">Walk Time</div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-2 text-[10px] font-mono text-airport-path bg-airport-path/5 rounded-lg px-3 py-2 border border-airport-path/10"
      >
        <Activity className="w-3 h-3 animate-pulse" />
        <span className="tracking-wider uppercase">Route Active — Follow Red Path</span>
      </motion.div>
    </motion.div>
  );
}
