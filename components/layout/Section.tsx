// Section wrapper with optional monogram divider.
// The divider reinforces the "connector that closes the loop" motif.
import type { ReactNode } from "react";
import Monogram from "@/components/brand/Monogram";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  divider?: boolean; // show the monogram divider above the content
  full?: boolean; // remove the max-width content column
};

export default function Section({
  children,
  id,
  className = "",
  divider = false,
  full = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative px-6 py-24 md:px-10 md:py-32 ${className}`}
    >
      {divider && (
        <div className="mb-16 flex justify-center opacity-70">
          <Monogram size={64} />
        </div>
      )}
      <div className={full ? "" : "mx-auto w-full max-w-6xl"}>{children}</div>
    </section>
  );
}
