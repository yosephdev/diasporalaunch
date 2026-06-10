export function BrandPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 600"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4B400" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F4B400" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {/* Diagonal black band */}
      <polygon points="600,0 800,0 800,260 460,600 260,600" fill="#0E0E10" opacity="0.92" />
      {/* Upward gold arrow */}
      <g transform="translate(140,140)" fill="url(#goldGrad)">
        <polygon points="120,0 240,200 165,200 165,360 75,360 75,200 0,200" />
      </g>
      {/* Adinkra-inspired line motif */}
      <g stroke="#0E0E10" strokeWidth="1.5" fill="none" opacity="0.18">
        <circle cx="660" cy="120" r="26" />
        <circle cx="660" cy="120" r="14" />
        <path d="M634 120 L686 120 M660 94 L660 146" />
      </g>
      {/* Small floating dots */}
      <g fill="#0E0E10" opacity="0.08">
        {Array.from({ length: 60 }).map((_, i) => (
          <circle
            key={i}
            cx={(i * 53) % 800}
            cy={(i * 91) % 600}
            r="2"
          />
        ))}
      </g>
    </svg>
  );
}
