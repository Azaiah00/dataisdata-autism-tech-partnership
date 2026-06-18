// DataIsData wordmark artwork (transparent PNG).
// Deliberate irony in the name — not a data company; the quiet orchestrator.
import Image from "next/image";

// Intrinsic size of the source art (public/dataisdata-wordmark.png).
const SRC_W = 941;
const SRC_H = 155;

type WordmarkProps = {
  height?: number; // rendered height in px
  className?: string;
  priority?: boolean;
};

export default function Wordmark({
  height = 28,
  className = "",
  priority = false,
}: WordmarkProps) {
  const width = Math.round((height * SRC_W) / SRC_H);
  return (
    <Image
      src="/dataisdata-wordmark.png"
      alt="DataIsData"
      width={width}
      height={height}
      priority={priority}
      className={`select-none [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.4))] ${className}`}
    />
  );
}
