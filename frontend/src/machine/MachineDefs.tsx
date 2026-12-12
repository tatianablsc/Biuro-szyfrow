export function MachineDefs() {
  return (
    <defs>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6b4423" />
        <stop offset="0.45" stopColor="#4a2c15" />
        <stop offset="1" stopColor="#2e1a0c" />
      </linearGradient>
      <pattern id="woodGrain" width="900" height="24" patternUnits="userSpaceOnUse">
        <path d="M0 6 Q 225 2 450 7 T 900 5" stroke="#000" strokeOpacity="0.12" fill="none" />
        <path d="M0 17 Q 300 21 600 15 T 900 18" stroke="#fff" strokeOpacity="0.04" fill="none" />
      </pattern>
      <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#24221f" />
        <stop offset="1" stopColor="#161513" />
      </linearGradient>
      <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a3833" />
        <stop offset="1" stopColor="#24221e" />
      </linearGradient>
      <linearGradient id="drum" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3b362c" />
        <stop offset="0.3" stopColor="#d8cdb2" />
        <stop offset="0.5" stopColor="#f4ecd8" />
        <stop offset="0.7" stopColor="#d8cdb2" />
        <stop offset="1" stopColor="#3b362c" />
      </linearGradient>
      <linearGradient id="thumbwheel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1b1a18" />
        <stop offset="0.5" stopColor="#5d5a53" />
        <stop offset="1" stopColor="#1b1a18" />
      </linearGradient>
      <radialGradient id="keycap" cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#3a3a3a" />
        <stop offset="1" stopColor="#0c0c0c" />
      </radialGradient>
      <linearGradient id="keyRim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e6e6e6" />
        <stop offset="1" stopColor="#7d7d7d" />
      </linearGradient>
      <radialGradient id="lampLit" cx="0.5" cy="0.45" r="0.6">
        <stop offset="0" stopColor="#fff7d6" />
        <stop offset="0.55" stopColor="#ffd66b" />
        <stop offset="1" stopColor="#e09a1f" />
      </radialGradient>
      <radialGradient id="lampOff" cx="0.45" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#3b3934" />
        <stop offset="1" stopColor="#1e1d1a" />
      </radialGradient>
      <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.6" />
      </filter>
    </defs>
  )
}
