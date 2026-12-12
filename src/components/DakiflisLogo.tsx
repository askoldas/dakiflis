interface DakiflisLogoProps {
  className?: string;
}

export function DakiflisLogo({ className }: DakiflisLogoProps) {
  return (
    <svg
      viewBox="0 0 420 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="DAKIFLIS"
      className={className}
    >
      {/* Folded-tile geometric D emblem */}
      <g fill="currentColor">
        {/* Left double mitered verticals */}
        <polygon points="8,10 20,22 20,74 8,86" />
        <polygon points="24,26 34,36 34,60 24,70" />
        {/* Top double horizontals */}
        <polygon points="12,8 64,8 64,20 24,20" />
        <polygon points="28,24 64,24 64,34 38,34" />
        {/* Right double mitered verticals */}
        <polygon points="69,10 79,20 79,60 69,60" />
        <polygon points="83,24 93,34 93,60 83,60" />
        {/* Bottom double slanted horizontals */}
        <polygon points="38,64 91,64 81,74 28,74" />
        <polygon points="24,78 77,78 67,88 12,88" />
      </g>

      {/* Bold DAKI + Light FLIS typographic wordmark */}
      <text
        x="114"
        y="69"
        fill="currentColor"
        fontFamily="inherit"
        fontSize="62"
        letterSpacing="-0.03em"
      >
        <tspan fontWeight="800">DAKI</tspan>
        <tspan fontWeight="400">FLIS</tspan>
      </text>
    </svg>
  );
}
