interface SectionWrapperProps {
  id?: string;
  dark?: boolean;
  alt?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function SectionWrapper({
  id,
  dark = false,
  alt = false,
  className = "",
  children,
}: SectionWrapperProps) {
  const bg = dark ? "bg-dark" : alt ? "bg-light" : "bg-sage";
  return (
    <section
      id={id}
      className={`${bg} py-20 lg:py-32 overflow-hidden ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-[1]">{children}</div>
    </section>
  );
}
