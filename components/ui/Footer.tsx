// Site footer with verbatim brand facts (contact, address, founder, social).
// Note: lucide-react no longer ships brand/social icons, so we use the
// generic ExternalLink icon for the LinkedIn link.
import { Mail, Phone, MapPin, Globe, ExternalLink } from "lucide-react";
import Monogram from "@/components/brand/Monogram";
import Wordmark from "@/components/brand/Wordmark";

export default function Footer() {
  return (
    <footer className="relative border-t border-platinum/10 bg-ink/60 px-4 py-12 sm:px-6 sm:py-16 md:px-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 sm:gap-12 md:grid-cols-3">
        {/* Brand + tagline. */}
        <div>
          <div className="flex items-center gap-3">
            <Monogram size={48} />
            <Wordmark height={28} />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-platinum/70">
            Innovation &amp; transformation connectors — geek ghostwriters behind
            the green curtain. Not data. Not analytics. The bridge.
          </p>
        </div>

        {/* Contact details (verbatim brand facts). */}
        <div className="space-y-3 text-sm text-platinum/80">
          <a
            href="mailto:info@dataisdata.com"
            data-cursor="hover"
            className="flex items-center gap-3 transition-colors hover:text-teal"
          >
            <Mail size={16} className="text-teal" /> info@dataisdata.com
          </a>
          <a
            href="tel:1.888.292.3282"
            data-cursor="hover"
            className="flex items-center gap-3 transition-colors hover:text-teal"
          >
            <Phone size={16} className="text-teal" /> 1.888.292.DATA
          </a>
          <a
            href="https://dataisdata.com"
            data-cursor="hover"
            className="flex items-center gap-3 transition-colors hover:text-teal"
          >
            <Globe size={16} className="text-teal" /> dataisdata.com
          </a>
          <p className="flex items-start gap-3">
            <MapPin size={16} className="mt-0.5 shrink-0 text-teal" />
            7305 Hancock Village Drive #136, Chesterfield, VA 23832
          </p>
        </div>

        {/* Founder + social. */}
        <div className="space-y-3 text-sm text-platinum/80">
          <p className="text-platinum">Anthony &ldquo;Tony&rdquo; Wood</p>
          <p className="text-platinum/60">Founder &amp; Owner</p>
          <p className="max-w-xs text-platinum/60">
            Former IBM Enterprise Architect; designed the first web-enabled ATM.
          </p>
          <a
            href="https://www.linkedin.com/in/anthony-wood-0951b5a0"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="inline-flex items-center gap-2 text-teal transition-colors hover:text-gold"
          >
            <ExternalLink size={16} /> LinkedIn
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-6xl border-t border-platinum/10 pt-6 text-xs text-platinum/40">
        © {new Date().getFullYear()} DataIsData LLC. All rights reserved.
      </div>
    </footer>
  );
}
