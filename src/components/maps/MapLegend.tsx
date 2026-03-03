const legendItems = [
  { color: 'hsl(210, 70%, 50%)', label: 'Terminal' },
  { color: 'hsl(280, 60%, 55%)', label: 'Metro' },
  { color: 'hsl(45, 80%, 50%)', label: 'Parking' },
  { color: 'hsl(150, 60%, 45%)', label: 'Drop-off / Entrance' },
  { color: 'hsl(0, 65%, 55%)', label: 'Exit Gate' },
  { color: 'hsl(260, 60%, 55%)', label: 'Boarding Gate' },
  { color: 'hsl(45, 80%, 50%)', label: 'Shop' },
  { color: 'hsl(320, 60%, 55%)', label: 'Duty Free' },
];

export function MapLegend() {
  return (
    <div className="absolute bottom-4 left-4 glass rounded-xl p-3 z-10">
      <h3 className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Legend</h3>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-sm flex-shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
