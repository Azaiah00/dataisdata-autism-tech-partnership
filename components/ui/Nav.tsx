"use client";

// Top navigation — transparent over hero, condenses on scroll.
// Mobile: hamburger opens a full-screen overlay with section links.
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import Monogram from "@/components/brand/Monogram";
import Wordmark from "@/components/brand/Wordmark";

const LINKS = [
  { label: "The Model", href: "#model" },
  { label: "Virginia", href: "#virginia" },
  { label: "About", href: "#about" },
  { label: "Partner", href: "#partner" },
];

export default function Nav() {
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[9990] transition-all duration-300 ${
        condensed || menuOpen
          ? "border-b border-platinum/10 bg-graphite/70 py-3 backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-4 md:py-6"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-6 md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-3" onClick={closeMenu}>
          <Monogram size={32} priority className="shrink-0 sm:hidden" />
          <Monogram size={36} priority className="hidden shrink-0 sm:block" />
          <Wordmark height={20} priority className="hidden min-w-0 sm:block" />
          <Wordmark height={18} priority className="min-w-0 sm:hidden" />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm uppercase tracking-[0.15em] text-platinum/80 transition-colors hover:text-mist"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <MagneticButton
            href="#partner"
            className="hidden rounded-full border border-teal/60 px-5 py-2 text-sm uppercase tracking-[0.15em] text-teal transition-colors hover:bg-teal hover:text-graphite sm:inline-flex"
          >
            Connect
          </MagneticButton>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-platinum/20 text-platinum md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div className="fixed inset-0 top-[57px] z-[9989] bg-graphite/95 backdrop-blur-lg md:hidden">
          <ul className="flex flex-col gap-2 px-6 py-8">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={closeMenu}
                  className="block rounded-xl border border-platinum/10 px-5 py-4 font-display text-2xl text-mist transition-colors hover:border-teal/40 hover:text-teal"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <MagneticButton
                href="#partner"
                onClick={closeMenu}
                className="w-full rounded-full bg-teal px-6 py-4 text-center text-sm uppercase tracking-[0.15em] text-graphite"
              >
                Become a Founding Partner
              </MagneticButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
