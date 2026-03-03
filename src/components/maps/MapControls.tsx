import { useAirport } from '@/contexts/AirportContext';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { motion } from 'framer-motion';

export function MapControls() {
  const { zoom, setZoom } = useAirport();

  const controls = [
    { icon: ZoomIn, action: () => setZoom(Math.min(zoom + 0.2, 3)), title: 'Zoom In' },
    { icon: ZoomOut, action: () => setZoom(Math.max(zoom - 0.2, 0.5)), title: 'Zoom Out' },
    { icon: Maximize, action: () => setZoom(1), title: 'Reset' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="absolute bottom-5 right-5 flex flex-col gap-1.5 z-10"
    >
      {controls.map(({ icon: Icon, action, title }, i) => (
        <button
          key={i}
          onClick={action}
          className="w-10 h-10 glass-card rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300 hover:border-primary/30"
          title={title}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </motion.div>
  );
}
