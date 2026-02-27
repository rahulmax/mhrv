interface SectionWrapperProps {
  id?: string;
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function SectionWrapper({
  id,
  dark = true,
  className = "",
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`${dark ? "bg-dark bg-grain" : "bg-light"} py-20 lg:py-32 overflow-hidden ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-[1]">{children}</div>
    </section>
  );
}
