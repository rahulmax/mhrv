interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  centered?: boolean;
  dark?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  centered = true,
  dark = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 lg:mb-16 ${centered ? "text-center" : ""}`}>
      {label && (
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent bg-accent/10 border border-accent/30 rounded-sm px-3 py-1 mb-4">
          {label}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${
          dark ? "text-white" : "text-[#111111]"
        }`}
      >
        {title}
      </h2>
      <div className={`w-16 h-1 bg-accent mt-4 ${centered ? "mx-auto" : ""}`} />
      {description && (
        <p
          className={`mt-4 text-lg ${
            dark ? "text-muted" : "text-muted-dark"
          } ${centered ? "max-w-2xl mx-auto" : "max-w-2xl"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
