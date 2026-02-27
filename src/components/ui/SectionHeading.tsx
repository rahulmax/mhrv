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
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 lg:mb-16 ${centered ? "text-center" : ""}`}>
      {label && (
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-green-dark bg-green/20 rounded-full px-4 py-1.5 mb-4">
          {label}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${
          dark ? "text-light" : "text-dark"
        }`}
      >
        {title}
      </h2>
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
