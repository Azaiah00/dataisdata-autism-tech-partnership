// DataIsData monogram artwork (transparent PNG).
// The broken ring = the connector that closes the loop between
// disconnected institutions, people, and emerging tech.
import Image from "next/image";

type MonogramProps = {
  size?: number; // square size in px
  className?: string;
  spin?: boolean; // slow rotation, useful as a loader
  priority?: boolean;
};

export default function Monogram({
  size = 96,
  className = "",
  spin = false,
  priority = false,
}: MonogramProps) {
  return (
    <Image
      src="/dataisdata-monogram.png"
      alt="DataIsData monogram"
      width={size}
      height={size}
      priority={priority}
      className={`select-none [filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.45))] ${
        spin ? "animate-[spin_16s_linear_infinite]" : ""
      } ${className}`}
    />
  );
}
