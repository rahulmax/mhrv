interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  dark?: boolean;
  withMarkers?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
  dark = false,
  withMarkers = false,
}: CardProps) {
  const base = dark
    ? "bg-dark-card border-dark-border"
    : "bg-white border-dark/10";

  const hoverStyles = hover
    ? "hover:border-dark/30 transition-colors duration-300"
    : "";

  const markers = withMarkers ? "corner-markers" : "";

  return (
    <div
      className={`border rounded-lg p-6 ${base} ${hoverStyles} ${markers} ${className}`}
    >
      {children}
    </div>
  );
}
