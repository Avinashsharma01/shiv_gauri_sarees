import React from "react";

interface BrandMarkProps {
  className?: string;
  variant?: "gold" | "burgundy" | "ivory";
}

export function BrandMark({ className = "h-10 w-10", variant = "gold" }: BrandMarkProps) {
  const stroke =
    variant === "burgundy"
      ? "#650F29"
      : variant === "ivory"
        ? "#FFF9F0"
        : "#B78A46";

  const accent = variant === "gold" ? "#650F29" : "#B78A46";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer heritage octagon motif */}
      <polygon
        points="32,3 52,11 61,32 52,53 32,61 12,53 3,32 12,11"
        stroke={stroke}
        strokeWidth="1.4"
      />
      <polygon
        points="32,8 48.5,14.5 56,32 48.5,49.5 32,56 15.5,49.5 8,32 15.5,14.5"
        stroke={stroke}
        strokeWidth="0.75"
        strokeOpacity="0.65"
      />
      {/* Corner zari diamond accents */}
      <circle cx="32" cy="3" r="1.6" fill={accent} stroke={stroke} strokeWidth="0.9" />
      <circle cx="32" cy="61" r="1.6" fill={accent} stroke={stroke} strokeWidth="0.9" />
      <circle cx="3" cy="32" r="1.6" fill={accent} stroke={stroke} strokeWidth="0.9" />
      <circle cx="61" cy="32" r="1.6" fill={accent} stroke={stroke} strokeWidth="0.9" />
      {/* Intertwined SGS monogram */}
      <text
        x="32"
        y="37.5"
        textAnchor="middle"
        fill={stroke}
        style={{
          fontFamily: "Georgia, 'Cormorant Garamond', serif",
          fontSize: "17px",
          fontWeight: 600,
          letterSpacing: "1.6px",
        }}
      >
        SGS
      </text>
      {/* Delicate arched crown line above monogram */}
      <path
        d="M22 21.5 Q32 16 42 21.5"
        stroke={stroke}
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M22 43.5 Q32 48.5 42 43.5"
        stroke={stroke}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        strokeOpacity="0.75"
      />
    </svg>
  );
}

export function YouTubeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
    </svg>
  );
}
