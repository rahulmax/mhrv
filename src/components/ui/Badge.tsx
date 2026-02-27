interface BadgeProps {
  variant: "method" | "metal";
  children: React.ReactNode;
}

export default function Badge({ variant, children }: BadgeProps) {
  const styles =
    variant === "method"
      ? "border border-accent/40 text-accent bg-accent/10"
      : "bg-white/10 text-white/70";

  return (
    <span
      className={`${styles} text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide inline-block`}
    >
      {children}
    </span>
  );
}
