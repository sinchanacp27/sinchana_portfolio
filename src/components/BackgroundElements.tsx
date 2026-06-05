export function HexGridBackground() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" style={{ filter: 'blur(1px)' }}>
      <defs>
        <pattern id="hexagon-pattern" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
          <path
            d="M 30 0 L 45 13 L 45 39 L 30 52 L 15 39 L 15 13 Z"
            fill="none"
            stroke="rgba(59, 130, 246, 0.3)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="100%" fill="url(#hexagon-pattern)" />
    </svg>
  );
}

export function CircuitBoard() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-5" preserveAspectRatio="none">
      <defs>
        <linearGradient id="circuit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(59, 130, 246, 0.4)" />
          <stop offset="100%" stopColor="rgba(139, 92, 246, 0.2)" />
        </linearGradient>
      </defs>
      <rect x="10%" y="10%" width="80%" height="80%" fill="none" stroke="url(#circuit-gradient)" strokeWidth="2" />
      <circle cx="15%" cy="15%" r="4" fill="rgba(59, 130, 246, 0.6)" />
      <circle cx="85%" cy="85%" r="4" fill="rgba(139, 92, 246, 0.6)" />
      <circle cx="15%" cy="85%" r="4" fill="rgba(34, 211, 238, 0.6)" />
      <line x1="15%" y1="15%" x2="85%" y2="85%" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="1" />
    </svg>
  );
}

export function DataNodes() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]">
      <defs>
        <radialGradient id="node-gradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(59, 130, 246, 0.8)" />
          <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
        </radialGradient>
      </defs>
      {[...Array(15)].map((_, i) => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        return (
          <g key={i}>
            <circle cx={`${x}%`} cy={`${y}%`} r="2" fill="rgba(59, 130, 246, 0.6)" />
            <circle cx={`${x}%`} cy={`${y}%`} r="6" fill="url(#node-gradient)" opacity="0.4" />
          </g>
        );
      })}
    </svg>
  );
}
