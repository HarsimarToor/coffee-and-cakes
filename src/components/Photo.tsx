import Image from "next/image";
import { FaMugHot } from "react-icons/fa6";

type Props = {
  src?: string;
  alt: string;
  label?: string; // shown on the placeholder until a real photo is added
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Shows a photo if `src` is set, otherwise a soft, coffee-toned placeholder. */
export default function Photo({ src, alt, label, className = "", priority, sizes = "(max-width: 768px) 100vw, 50vw" }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-latte via-cream to-foam ${className}`}
    >
      <div className="absolute -top-8 -right-8 h-36 w-36 rounded-full bg-caramel/10" />
      <div className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-mocha/10" />
      <div className="relative flex flex-col items-center gap-2 text-mocha/60">
        <FaMugHot className="h-9 w-9" />
        {label && <span className="px-3 text-center text-xs font-semibold tracking-wide text-muted">{label}</span>}
      </div>
    </div>
  );
}
