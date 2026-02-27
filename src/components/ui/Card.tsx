interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  light?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
  light = false,
}: CardProps) {
  const base = light
    ? "bg-dark/5 border-dark/10"
    : "bg-white/5 backdrop-blur-sm border-white/10";

  const hoverStyles =
    hover && !light
      ? "hover:bg-white/10 hover:border-white/20 transition-all duration-300"
      : hover && light
        ? "hover:bg-dark/10 hover:border-dark/20 transition-all duration-300"
        : "";

  return (
    <div
      className={`border rounded-2xl p-6 ${base} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
