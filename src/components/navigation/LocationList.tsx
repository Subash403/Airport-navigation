import { Location } from '@/types/airport';
import { useAirport } from '@/contexts/AirportContext';
import { findRoute } from '@/data/mockNavigation';
import { getLocationColor } from '@/data/airportData';
import { MapPin, Navigation, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  locations: Location[];
  terminalId: string;
}

export function LocationList({ locations, terminalId }: Props) {
  const { selectedLocationId, setSelectedLocationId, setNavigationResult } = useAirport();

  const handleClick = (locationId: string) => {
    if (locationId === 'entrance') return;
    setSelectedLocationId(locationId);
    const result = findRoute(terminalId, locationId);
    setNavigationResult(result);
  };

  // Group locations by type
  const entrance = locations.filter(l => l.type === 'entrance');
  const checkpoints = locations.filter(l => ['checkin', 'security', 'immigration'].includes(l.type));
  const gates = locations.filter(l => l.type === 'boarding-gate');
  const shops = locations.filter(l => ['shop', 'dutyfree'].includes(l.type));
  const amenities = locations.filter(l => ['food-court', 'lounge', 'currency-exchange', 'restroom'].includes(l.type));

  const groups = [
    { label: 'Entry', items: entrance },
    { label: 'Checkpoints', items: checkpoints },
    { label: 'Boarding Gates', items: gates },
    { label: 'Shopping', items: shops },
    { label: 'Amenities', items: amenities },
  ].filter(g => g.items.length > 0);

  return (
    <div className="py-3 px-3">
      {groups.map((group, gi) => (
        <div key={group.label} className="mb-3">
          <div className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-[0.15em] px-2 mb-1.5">
            {group.label}
          </div>
          <div className="space-y-0.5">
            {group.items.map((loc, li) => {
              const isActive = selectedLocationId === loc.id;
              const isEntrance = loc.id === 'entrance';
              const color = getLocationColor(loc.type);

              return (
                <motion.button
                  key={loc.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: gi * 0.05 + li * 0.03, duration: 0.3 }}
                  onClick={() => handleClick(loc.id)}
                  disabled={isEntrance}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center gap-2.5 transition-all duration-300 group ${
                    isActive
                      ? 'glass-card text-foreground border-primary/20'
                      : isEntrance
                        ? 'text-muted-foreground/40 cursor-default'
                        : 'text-foreground/70 hover:bg-secondary/40 hover:text-foreground'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-sm flex-shrink-0 transition-all duration-300 ${isActive ? 'scale-125' : ''}`}
                    style={{ backgroundColor: color, opacity: isActive ? 0.9 : 0.5 }}
                  />
                  <span className="flex-1 truncate font-medium">{loc.name}</span>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex items-center gap-1"
                    >
                      <Navigation className="w-3 h-3 text-airport-path" />
                    </motion.div>
                  )}
                  {!isEntrance && !isActive && (
                    <ChevronRight className="w-3 h-3 text-muted-foreground/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
