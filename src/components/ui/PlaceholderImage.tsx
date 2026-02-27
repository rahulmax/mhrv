import { Camera } from "lucide-react";

interface PlaceholderImageProps {
  label: string;
  aspectRatio?: string;
  className?: string;
  icon?: React.ReactNode;
}

export default function PlaceholderImage({
  label,
  aspectRatio = "16/9",
  className = "",
  icon,
}: PlaceholderImageProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder image for ${label}`}
      className={`bg-gradient-to-br from-accent/20 to-accent-green/20 rounded-xl flex flex-col items-center justify-center ${className}`}
      style={{ aspectRatio }}
    >
      {icon || <Camera size={32} className="text-white/40" />}
      <span className="text-sm text-white/40 mt-2">{label}</span>
    </div>
  );
}
