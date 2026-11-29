import React from "react";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

/** Minimal crescent moon + orbit + star emblem paired with editorial serif wordmark. */
export const CaryoraLogo: React.FC<LogoProps> = ({
  className = "",
  showTagline = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Tilted orbital ellipse */}
        <ellipse
          cx="18"
          cy="18"
          rx="15"
          ry="7.5"
          transform="rotate(-26 18 18)"
          stroke="var(--accent-secondary)"
          strokeWidth="1.2"
          strokeDasharray="2.5 2.5"
          opacity="0.85"
        />
        {/* Crescent moon */}
        <path
          d="M20.2 8.4a9.6 9.6 0 1 0 7.4 15.8 7.8 7.8 0 0 1-7.4-15.8Z"
          fill="var(--planet-beige)"
        />
        {/* Tiny four-point star */}
        <path
          d="M25.5 7.5L26.2 9.8L28.5 10.5L26.2 11.2L25.5 13.5L24.8 11.2L22.5 10.5L24.8 9.8L25.5 7.5Z"
          fill="var(--accent-primary)"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className="font-serif-display text-xl font-medium tracking-tight"
          style={{ color: "var(--text-main)" }}
        >
          Caryora
        </span>
        {showTagline && (
          <span
            className="text-[11px] tracking-wide mt-0.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Your universe. Your possibilities.
          </span>
        )}
      </div>
    </div>
  );
};

/** Subtle editorial planet, crescent shadow, orbit rings, and quiet starfield for the Hero. */
export const HeroPlanetIllustration: React.FC = () => {
  return (
    <div
      className="relative w-full max-w-[440px] mx-auto aspect-square flex items-center justify-center select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="caryoraPlanetGrad" cx="35%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#EADBC2" />
            <stop offset="55%" stopColor="#D8C5A5" />
            <stop offset="100%" stopColor="#A99679" />
          </radialGradient>
          <radialGradient id="caryoraHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.16" />
            <stop offset="65%" stopColor="var(--planet-beige)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--bg-main)" stopOpacity="0" />
          </radialGradient>
          <clipPath id="planetClip">
            <circle cx="210" cy="210" r="108" />
          </clipPath>
        </defs>

        {/* Soft atmospheric aura */}
        <circle cx="210" cy="210" r="185" fill="url(#caryoraHalo)" />

        {/* Outer concentric circular orbit lines */}
        <circle
          cx="210"
          cy="210"
          r="176"
          stroke="var(--orbit-color)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx="210"
          cy="210"
          r="142"
          stroke="var(--orbit-color)"
          strokeWidth="1"
        />

        {/* Back arc of tilted planetary ring */}
        <path
          d="M 52 246 A 174 52 -18 0 1 368 174"
          stroke="var(--accent-secondary)"
          strokeWidth="1.4"
          opacity="0.45"
          fill="none"
        />

        {/* Planet body */}
        <circle cx="210" cy="210" r="108" fill="url(#caryoraPlanetGrad)" />

        {/* Subtle surface bands & craters clipped to planet */}
        <g clipPath="url(#planetClip)">
          <path
            d="M 90 178 Q 195 162 330 192"
            stroke="#C3AE8B"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.32"
            fill="none"
          />
          <path
            d="M 105 245 Q 210 264 325 232"
            stroke="#B69F7D"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.24"
            fill="none"
          />
          <circle cx="164" cy="172" r="13" fill="#BEA988" opacity="0.32" />
          <circle cx="238" cy="236" r="18" fill="#B69F7D" opacity="0.26" />
          <circle cx="256" cy="166" r="7" fill="#BEA988" opacity="0.28" />
          {/* Gentle crescent night shadow */}
          <path
            d="M 225 98 A 110 110 0 0 1 225 322 A 95 110 0 0 0 225 98 Z"
            fill="var(--bg-main)"
            opacity="0.22"
          />
        </g>

        {/* Front arc of tilted planetary ring */}
        <path
          d="M 368 174 A 174 52 -18 0 1 52 246"
          stroke="var(--planet-beige)"
          strokeWidth="1.6"
          opacity="0.72"
          fill="none"
        />

        {/* Small orbiting moon on outer orbit */}
        <circle cx="348" cy="100" r="11" fill="var(--accent-primary)" opacity="0.9" />
        <circle cx="352" cy="97" r="10" fill="var(--bg-main)" opacity="0.24" />

        {/* Secondary tiny satellite on inner orbit */}
        <circle cx="88" cy="138" r="5" fill="var(--accent-secondary)" opacity="0.85" />

        {/* Four-point celestial stars & dots */}
        <path
          d="M84 82L85.8 87.2L91 89L85.8 90.8L84 96L82.2 90.8L77 89L82.2 87.2L84 82Z"
          fill="var(--planet-beige)"
          opacity="0.9"
        />
        <path
          d="M326 308L327.6 312.4L332 314L327.6 315.6L326 320L324.4 315.6L320 314L324.4 312.4L326 308Z"
          fill="var(--accent-primary)"
          opacity="0.85"
        />
        <circle cx="132" cy="346" r="2.2" fill="var(--accent-secondary)" opacity="0.7" />
        <circle cx="366" cy="246" r="2" fill="var(--planet-beige)" opacity="0.7" />
        <circle cx="292" cy="64" r="1.8" fill="var(--accent-primary)" opacity="0.65" />
        <circle cx="56" cy="284" r="1.6" fill="var(--accent-secondary)" opacity="0.6" />
      </svg>
    </div>
  );
};

/** Small quiet celestial ornament used sparingly between major sections. */
export const ConstellationDivider: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-8 select-none ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-14"
        style={{ backgroundColor: "var(--border-color)" }}
      />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 2L11.3 8.7L18 10L11.3 11.3L10 18L8.7 11.3L2 10L8.7 8.7L10 2Z"
          fill="var(--accent-primary)"
          opacity="0.75"
        />
      </svg>
      <span
        className="h-px w-14"
        style={{ backgroundColor: "var(--border-color)" }}
      />
    </div>
  );
};
