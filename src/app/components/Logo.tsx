export default function Logo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Black background circle */}
      <circle
        cx="60"
        cy="60"
        r="58"
        fill="#000000"
        stroke="#1a1a1a"
        strokeWidth="2"
      />
      
      {/* Letter B - Left side with elegant serif style */}
      <g>
        {/* Main vertical stem with top serif */}
        <path
          d="M 32 20 L 32 25 L 32 90 L 32 100"
          stroke="white"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        {/* Top serif */}
        <path
          d="M 32 20 L 27 15 L 32 10 L 37 15 Z"
          fill="white"
        />
        {/* Bottom serif */}
        <path
          d="M 32 100 L 27 105 L 32 110 L 37 105 Z"
          fill="white"
        />
        
        {/* Top loop of B - integrated with N */}
        <path
          d="M 32 30 Q 32 30 48 30 Q 58 30 58 40 Q 58 50 48 50 L 32 50"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Bottom loop of B - larger and more prominent */}
        <path
          d="M 32 55 Q 32 55 48 55 Q 58 55 58 65 Q 58 75 48 75 Q 38 75 32 75"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      
      {/* Letter N - Right side, elegantly intertwined with B */}
      <g>
        {/* Left vertical stem (shared/overlapping with B's right edge) */}
        <path
          d="M 52 30 L 52 90"
          stroke="white"
          strokeWidth="7"
          strokeLinecap="round"
        />
        
        {/* Diagonal stroke - distinctive double-line effect */}
        <path
          d="M 52 30 L 88 90"
          stroke="white"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Secondary diagonal for depth effect */}
        <path
          d="M 54 32 L 90 92"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.4"
        />
        
        {/* Right vertical stem with serifs */}
        <path
          d="M 88 20 L 88 25 L 88 90 L 88 100"
          stroke="white"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Top serif */}
        <path
          d="M 88 20 L 83 15 L 88 10 L 93 15 Z"
          fill="white"
        />
        {/* Bottom serif */}
        <path
          d="M 88 100 L 83 105 L 88 110 L 93 105 Z"
          fill="white"
        />
      </g>
      
      {/* Decorative connecting element between B and N */}
      <path
        d="M 48 50 Q 50 50 52 52"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}
