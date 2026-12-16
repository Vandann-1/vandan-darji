interface BrandLogoProps {
  className?: string;
  primaryColor?: string;
  secondaryColor?: string;
  width?: number;
  height?: number;
}

export function BrandLogo({
  className = "",
  primaryColor = "#171717",
  secondaryColor = "#666666",
  width = 28,
  height = 24,
}: BrandLogoProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 28 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 4L10 20L15 10L12 4H2Z" fill={primaryColor} />
      <path d="M13 4L18 14L26 4H13Z" fill={secondaryColor} />
    </svg>
  );
}
