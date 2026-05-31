interface RadarChartProps {
  genres: { name: string; value: number }[];
  color: string;
  size?: number;
}

export function RadarChart({ genres, color, size = 350 }: RadarChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 40;
  const levels = 5;
  const n = genres.length;

  const getAngle = (i: number) => (2 * Math.PI * i) / n - Math.PI / 2;

  const getPoint = (i: number, value: number) => {
    const angle = getAngle(i);
    const r = maxR * (value / 100);
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const polygonPath =
    genres
      .map((g, i) => {
        const p = getPoint(i, g.value);
        return `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`;
      })
      .join(" ") + " Z";

  const axisEndpoints = genres.map((_, i) => {
    const angle = getAngle(i);
    return {
      x: cx + maxR * Math.cos(angle),
      y: cy + maxR * Math.sin(angle),
      angle,
    };
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto"
    >
      {/* Concentric grid circles */}
      {Array.from({ length: levels }, (_, i) => {
        const r = maxR * ((i + 1) / levels);
        return (
          <circle
            key={`grid-${i}`}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#3f3f46"
            strokeWidth="1"
          />
        );
      })}

      {/* Axis lines */}
      {axisEndpoints.map((a, i) => (
        <line
          key={`axis-${i}`}
          x1={cx}
          y1={cy}
          x2={a.x}
          y2={a.y}
          stroke="#3f3f46"
          strokeWidth="1"
        />
      ))}

      {/* Data polygon fill */}
      <path d={polygonPath} fill={color} fillOpacity="0.25" />

      {/* Data polygon stroke */}
      <path d={polygonPath} fill="none" stroke={color} strokeWidth="3" />

      {/* Data points */}
      {genres.map((g, i) => {
        const p = getPoint(i, g.value);
        return (
          <circle
            key={`dot-${i}`}
            cx={p.x}
            cy={p.y}
            r="4"
            fill={color}
          />
        );
      })}

      {/* Labels at axis endpoints */}
      {axisEndpoints.map((a, i) => {
        const labelR = maxR + 22;
        const lx = cx + labelR * Math.cos(a.angle);
        const ly = cy + labelR * Math.sin(a.angle);
        return (
          <text
            key={`label-${i}`}
            x={lx}
            y={ly}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#a1a1aa"
            fontSize="12"
            fontWeight="500"
          >
            {genres[i].name}
          </text>
        );
      })}
    </svg>
  );
}
