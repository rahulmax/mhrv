interface BadgeProps {
  variant: "method" | "metal";
  children: React.ReactNode;
}

export default function Badge({ variant, children }: BadgeProps) {
  const styles =
    variant === "method"
      ? "border border-green/50 text-green-dark bg-green/10"
      : "bg-dark/5 text-muted-dark";

  return (
    <span
      className={`${styles} text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide inline-block`}
    >
      {children}
    </span>
  );
}
