import { Phone, Mail, MapPin, Clock, createLucideIcon } from "lucide-react";
import logo from "@/assets/logo.png";

const InstagramIcon = createLucideIcon("Instagram", [
  ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "instagram-frame" }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "instagram-lens" }],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "instagram-dot" }],
]);

const FacebookIcon = createLucideIcon("Facebook", [
  ["path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", key: "facebook-mark" }],
]);

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* About */}
          <div>
            <img src={logo.src} width={1114} height={402} alt="Positana Haushaltshilfe" className="h-10 w-auto mb-4 brightness-0 invert" loading="lazy" decoding="async" />
            <p className="text-primary-foreground/80 leading-relaxed">
              Seit 1993 begleiten wir Menschen im Alltag – mit Herz, Verlässlichkeit und einem offenen Ohr für Ihre Wünsche.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.instagram.com/positana.wittingen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Positana Haushaltshilfe Wittingen auf Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/25 text-primary-foreground/80 transition-colors hover:border-accent hover:text-accent"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/positana.wittingen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Positana Haushaltshilfe Wittingen auf Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/25 text-primary-foreground/80 transition-colors hover:border-accent hover:text-accent"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-lg mb-4">Navigation</h4>
            <ul className="space-y-2">
              {[
                { label: "Startseite", path: "/" },
                { label: "Leistungen", path: "/leistungen" },
                { label: "Über uns", path: "/ueber-uns" },
                { label: "Ablauf", path: "/ablauf" },
                { label: "Abrechnung", path: "/abrechnung" },
                { label: "FAQ", path: "/faq" },
                { label: "Ratgeber", path: "/ratgeber" },
                { label: "Kontakt", path: "/kontakt" },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-4">Kontakt</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 shrink-0" />
                <div>
                  <a href="tel:058317978" className="hover:text-accent transition-colors block">05831 7978</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 shrink-0" />
                <a href="mailto:info@wl-pflege.de" className="hover:text-accent transition-colors">
                  info@wl-pflege.de
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 shrink-0" />
                <span>Lange Straße 48, 29378 Wittingen</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 shrink-0" />
                <span>Mo–Fr: 8:00–14:00 Uhr</span>
              </li>
            </ul>
          </div>

          {/* Local landing pages */}
          <div>
            <h4 className="font-serif text-lg mb-4">Haushaltshilfe vor Ort</h4>
            <ul className="space-y-2">
              {[
                { label: "Haushaltshilfe Wittingen", path: "/haushaltshilfe/haushaltshilfe-wittingen" },
                { label: "Haushaltshilfe Knesebeck", path: "/haushaltshilfe/haushaltshilfe-knesebeck" },
                { label: "Haushaltshilfe Hankensbüttel", path: "/haushaltshilfe/haushaltshilfe-hankensbuettel" },
                { label: "Alltagsbegleitung", path: "/haushaltshilfe/alltagsbegleitung-wittingen" },
                { label: "Fahrdienste", path: "/haushaltshilfe/fahrdienste-wittingen" },
                { label: "Hausmeisterdienst", path: "/haushaltshilfe/hausmeisterdienst-wittingen" },
              ].map((link) => (
                <li key={link.path}>
                  <a href={link.path} className="text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-serif text-lg mb-4">Rechtliches</h4>
            <ul className="space-y-2">
              <li>
                <a href="/impressum" className="text-primary-foreground/70 hover:text-accent transition-colors">
                  Impressum
                </a>
              </li>
              <li>
                <a href="/datenschutz" className="text-primary-foreground/70 hover:text-accent transition-colors">
                  Datenschutzerklärung
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/50 text-sm">
          © {new Date().getFullYear()} Positana Haushaltshilfe. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
