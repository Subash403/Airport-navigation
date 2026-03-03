interface SvgTooltipProps {
  x: number;
  y: number;
  name: string;
  type: string;
  visible: boolean;
}

export function SvgTooltip({ x, y, name, type, visible }: SvgTooltipProps) {
  if (!visible) return null;

  const label = type.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const tooltipWidth = Math.max(name.length * 7.5, label.length * 6, 100);
  const halfW = tooltipWidth / 2;

  return (
    <g transform={`translate(${x}, ${y - 40})`} style={{ pointerEvents: 'none' }}>
      {/* Shadow */}
      <rect
        x={-halfW - 2}
        y={-17}
        width={tooltipWidth + 4}
        height={36}
        rx={10}
        fill="hsla(222, 28%, 3%, 0.5)"
        filter="url(#terminal-glow)"
      />
      {/* Background */}
      <rect
        x={-halfW}
        y={-16}
        width={tooltipWidth}
        height={34}
        rx={8}
        fill="hsla(222, 28%, 8%, 0.95)"
        stroke="hsla(200, 85%, 55%, 0.25)"
        strokeWidth={0.8}
      />
      {/* Arrow */}
      <polygon
        points={`-4,18 4,18 0,23`}
        fill="hsla(222, 28%, 8%, 0.95)"
      />
      {/* Name */}
      <text
        textAnchor="middle"
        y={-2}
        fill="hsl(210, 40%, 94%)"
        fontSize={10}
        fontWeight={700}
        letterSpacing={0.3}
      >
        {name}
      </text>
      {/* Type label */}
      <text
        textAnchor="middle"
        y={11}
        fill="hsl(200, 85%, 55%)"
        fontSize={7}
        fontWeight={500}
        letterSpacing={0.8}
      >
        {label.toUpperCase()}
      </text>
    </g>
  );
}
