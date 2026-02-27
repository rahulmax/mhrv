import { Camera } from "lucide-react";

interface PlaceholderImageProps {
  label: string;
  aspectRatio?: string;
  className?: string;
  icon?: React.ReactNode;
  src?: string;
}

export default function PlaceholderImage({
  label,
  aspectRatio = "16/9",
  className = "",
  icon,
  src,
}: PlaceholderImageProps) {
  if (src) {
    return (
      <div
        className={`rounded-lg overflow-hidden ${className}`}
        style={{ aspectRatio }}
      >
        <img
          src={src}
          alt={label}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder image for ${label}`}
      className={`bg-gradient-to-br from-green/20 to-green/5 rounded-lg flex flex-col items-center justify-center ${className}`}
      style={{ aspectRatio }}
    >
      {icon || <Camera size={32} className="text-dark/30" />}
      <span className="text-sm text-dark/30 mt-2">{label}</span>
    </div>
  );
}
