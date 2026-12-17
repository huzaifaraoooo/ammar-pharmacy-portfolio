export function MoleculeIllustration({ className = '', size = 56 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="32,12 48,21 48,39 32,48 16,39 16,21"
        stroke="#FF6B1A"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <polygon
        points="32,18 42.5,24 42.5,36 32,42 21.5,36 21.5,24"
        stroke="#FFA347"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <line x1="32" y1="4" x2="32" y2="12" stroke="#F4F4F5" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="48" y1="21" x2="56" y2="16" stroke="#F4F4F5" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="16" y1="39" x2="8" y2="44" stroke="#F4F4F5" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="32" cy="4" r="2.75" fill="#FF6B1A" />
      <circle cx="56" cy="16" r="2.75" fill="#FFA347" />
      <circle cx="8" cy="44" r="2.75" fill="#F4F4F5" />
      <circle cx="32" cy="48" r="2.5" fill="#FF6B1A" />
    </svg>
  );
}

export function PortraitLatticeSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="200" cy="220" r="145" stroke="#FF8C42" strokeWidth="1" strokeDasharray="4 6" opacity="0.55" />
      <circle cx="200" cy="220" r="96" stroke="white" strokeWidth="1" opacity="0.35" />
      <polygon
        points="200,110 295,165 295,275 200,330 105,275 105,165"
        stroke="#FF6B1A"
        strokeWidth="1"
        opacity="0.45"
      />
      <path
        d="M36 355 H135 L155 322 L175 385 L196 340 L212 355 H364"
        stroke="#FF6B1A"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
      <circle cx="295" cy="165" r="4" fill="#FF6B1A" />
      <circle cx="105" cy="275" r="4" fill="#FFA347" />
    </svg>
  );
}

export function ResearchMolecularBackdrop({ className = '' }) {
  return (
    <svg
      viewBox="0 0 900 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g stroke="#FF8C42" strokeWidth="1" opacity="0.75">
        <polygon points="760,40 820,75 820,145 760,180 700,145 700,75" />
        <polygon points="820,145 880,180 880,250 820,285 760,250 760,180" />
        <polygon points="700,145 760,180 760,250 700,285 640,250 640,180" />
        <circle cx="760" cy="180" r="4.5" fill="#FF6B1A" />
        <circle cx="820" cy="145" r="3.5" fill="#FFA347" />
        <circle cx="700" cy="285" r="3.5" fill="#FFFFFF" />
      </g>
      <path
        d="M20 350 Q 150 280, 290 330 T 580 300 T 880 340"
        stroke="#FF6B1A"
        strokeWidth="1.3"
        strokeDasharray="5 6"
      />
    </svg>
  );
}
