interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  dark?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
  dark = false,
}: CardProps) {
  const base = dark
    ? "bg-dark-card border-dark-border"
    : "bg-white border-dark/10";

  const hoverStyles = hover
    ? "hover:border-dark/30 transition-colors duration-300"
    : "";

  return (
    <div
      className={`border rounded-lg p-6 ${base} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
