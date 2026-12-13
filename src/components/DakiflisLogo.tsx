interface DakiflisLogoProps {
  className?: string;
  inverted?: boolean;
  priority?: boolean;
}

export function DakiflisLogo({
  className,
  inverted = false,
  priority = false,
}: DakiflisLogoProps) {
  return (
    <img
      src="/images/dakiflis-logo.png"
      alt="DAKIFLIS"
      width={1024}
      height={240}
      className={className}
      style={inverted ? { filter: "brightness(0) invert(1)" } : undefined}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? undefined : "lazy"}
      decoding="async"
    />
  );
}
