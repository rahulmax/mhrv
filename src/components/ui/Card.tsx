interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  light?: boolean;
  accentBorder?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
  light = false,
  accentBorder = false,
}: CardProps) {
  const base = light
    ? "bg-white border-gray-200"
    : "bg-[#1A1A1A] border-[#2A2A2A]";

  const hoverStyles = hover
    ? "hover:border-accent/50 transition-colors duration-300"
    : "";

  const accentLeft = accentBorder ? "border-l-4 border-l-accent" : "";

  return (
    <div
      className={`border rounded-lg p-6 ${base} ${hoverStyles} ${accentLeft} ${className}`}
    >
      {children}
    </div>
  );
}
