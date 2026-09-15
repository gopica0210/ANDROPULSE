import React from 'react';
import { EngagementFingerprint } from '../../types';

interface RadarFingerprintChartProps {
  fingerprint: EngagementFingerprint;
  size?: number;
  showLabels?: boolean;
}

export const RadarFingerprintChart: React.FC<RadarFingerprintChartProps> = ({
  fingerprint,
  size = 280,
  showLabels = true
}) => {
  const center = size / 2;
  const radius = (size / 2) - 40;

  const metrics = [
    { label: 'Attendance', value: fingerprint.attendance, angle: -Math.PI / 2 },
    { label: 'Tasks', value: fingerprint.taskCompletion, angle: -Math.PI / 2 + (2 * Math.PI) / 5 },
    { label: 'Projects', value: fingerprint.projectParticipation, angle: -Math.PI / 2 + (4 * Math.PI) / 5 },
    { label: 'Workshops', value: fingerprint.workshopParticipation, angle: -Math.PI / 2 + (6 * Math.PI) / 5 },
    { label: 'Contributions', value: fingerprint.contributions, angle: -Math.PI / 2 + (8 * Math.PI) / 5 },
  ];

  // Helper to convert polar to cartesian
  const getCoordinates = (value: number, angle: number) => {
    const r = (value / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Web rings (25%, 50%, 75%, 100%)
  const rings = [0.25, 0.5, 0.75, 1.0];

  // Compute polygon points for the member's fingerprint
  const polygonPoints = metrics
    .map(m => {
      const coords = getCoordinates(m.value, m.angle);
      return `${coords.x},${coords.y}`;
    })
    .join(' ');

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size} className="overflow-visible">
        <defs>
          <radialGradient id="radarGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#8b5cf6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.05" />
          </radialGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background rings */}
        {rings.map((factor, idx) => {
          const ringRadius = radius * factor;
          const points = metrics
            .map(m => {
              const x = center + ringRadius * Math.cos(m.angle);
              const y = center + ringRadius * Math.sin(m.angle);
              return `${x},${y}`;
            })
            .join(' ');

          return (
            <polygon
              key={idx}
              points={points}
              fill="none"
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray={idx < 3 ? "3,3" : "none"}
              opacity="0.6"
            />
          );
        })}

        {/* Axis spokes */}
        {metrics.map((m, idx) => {
          const endX = center + radius * Math.cos(m.angle);
          const endY = center + radius * Math.sin(m.angle);
          return (
            <line
              key={idx}
              x1={center}
              y1={center}
              x2={endX}
              y2={endY}
              stroke="#334155"
              strokeWidth="1"
              opacity="0.7"
            />
          );
        })}

        {/* Active Fingerprint Polygon */}
        <polygon
          points={polygonPoints}
          fill="url(#radarGradient)"
          stroke="#60a5fa"
          strokeWidth="2.5"
          filter="url(#glow)"
        />

        {/* Data points and value indicators */}
        {metrics.map((m, idx) => {
          const coords = getCoordinates(m.value, m.angle);
          return (
            <g key={idx}>
              <circle
                cx={coords.x}
                cy={coords.y}
                r="4.5"
                fill="#38bdf8"
                stroke="#0f172a"
                strokeWidth="2"
                className="transition-all duration-300 hover:r-6"
              />
            </g>
          );
        })}

        {/* Metric Labels */}
        {showLabels && metrics.map((m, idx) => {
          const labelRadius = radius + 24;
          const lx = center + labelRadius * Math.cos(m.angle);
          const ly = center + labelRadius * Math.sin(m.angle);

          let textAnchor: 'middle' | 'start' | 'end' = "middle";
          if (Math.cos(m.angle) > 0.3) textAnchor = "start";
          if (Math.cos(m.angle) < -0.3) textAnchor = "end";

          return (
            <text
              key={idx}
              x={lx}
              y={ly}
              textAnchor={textAnchor}
              dominantBaseline="central"
              className="text-[11px] font-semibold fill-slate-300 select-none"
            >
              {m.label} ({m.value}%)
            </text>
          );
        })}
      </svg>
    </div>
  );
};
