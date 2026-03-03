import React, { createContext, useContext, useState, ReactNode } from 'react';
import { NavigationResult, TerminalCategory } from '@/types/airport';

interface AirportContextType {
  viewFilter: TerminalCategory | 'all';
  setViewFilter: (filter: TerminalCategory | 'all') => void;
  navigationResult: NavigationResult | null;
  setNavigationResult: (result: NavigationResult | null) => void;
  zoom: number;
  setZoom: (zoom: number) => void;
  selectedLocationId: string | null;
  setSelectedLocationId: (id: string | null) => void;
}

const AirportContext = createContext<AirportContextType | undefined>(undefined);

export function AirportProvider({ children }: { children: ReactNode }) {
  const [viewFilter, setViewFilter] = useState<TerminalCategory | 'all'>('all');
  const [navigationResult, setNavigationResult] = useState<NavigationResult | null>(null);
  const [zoom, setZoom] = useState(1);
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);

  return (
    <AirportContext.Provider
      value={{
        viewFilter, setViewFilter,
        navigationResult, setNavigationResult,
        zoom, setZoom,
        selectedLocationId, setSelectedLocationId,
      }}
    >
      {children}
    </AirportContext.Provider>
  );
}

export function useAirport() {
  const context = useContext(AirportContext);
  if (!context) throw new Error('useAirport must be used within AirportProvider');
  return context;
}
