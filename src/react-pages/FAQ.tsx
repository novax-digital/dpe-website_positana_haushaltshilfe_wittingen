import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SEO from "@/components/SEO";

const faqs = [
  {
    q: "Welche Leistungen bieten Sie an?",
    a: "Wir unterstützen im Haushalt, bei Einkäufen, Wäsche, Ordnung, Botengängen, Alltagsbegleitung, Fahrdiensten und praktischen Aufgaben rund ums Zuhause. Gemeinsam stimmen wir ab, welche Hilfe wirklich entlastet.",
  },
  {
    q: "Entstehen für mich Kosten?",
    a: "Bei vorhandenem Pflegegrad kann häufig der Entlastungsbetrag nach § 45b SGB XI genutzt werden. Viele Leistungen rechnen wir direkt mit der Pflegekasse ab. Falls Eigenanteile entstehen, besprechen wir diese transparent vor Beginn.",
  },
  {
    q: "Brauche ich einen Pflegegrad?",
    a: "Für die Abrechnung über Entlastungsleistungen ist ein Pflegegrad Voraussetzung. Haushaltshilfe und Begleitung können aber auch privat vereinbart werden. Wir erklären im Gespräch, welche Möglichkeit zu Ihrer Situation passt.",
  },
  {
    q: "Wie schnell kann die Unterstützung starten?",
    a: "Nach einem ersten Beratungsgespräch erstellen wir zeitnah ein individuelles Angebot. Der Start hängt vom gewünschten Umfang, den Einsatzzeiten und der aktuellen Kapazität ab.",
  },
  {
    q: "Bekomme ich möglichst die gleiche Person?",
    a: "Ja, feste Bezugspersonen sind uns wichtig. Vertrauen und Kontinuität machen Alltagshilfe leichter. Bei Urlaub oder Krankheit sorgen wir nach Möglichkeit für eine gut eingearbeitete Vertretung.",
  },
  {
    q: "Welche Leistungen werden von der Pflegekasse übernommen?",
    a: "Unsere Leistungen können insbesondere über den Entlastungsbetrag (§ 45b SGB XI) und je nach Situation über Verhinderungspflege (§ 39 SGB XI) abgerechnet werden. Dazu gehören Haushaltshilfe, Alltagsbegleitung und Fahrdienste.",
  },
  {
    q: "Können Angehörige die Hilfe für ihre Eltern organisieren?",
    a: "Selbstverständlich. Viele Anfragen kommen von Töchtern, Söhnen oder Partnern. Wir nehmen uns Zeit, klären Bedarf, Pflegegrad, Abrechnung und stimmen die nächsten Schritte gemeinsam ab.",
  },
];

const FAQ = () => {
  useScrollAnimation();

  return (
    <>
      <SEO title="Häufige Fragen (FAQ)" description="Antworten auf häufige Fragen zu Haushaltshilfe, Pflegegrad, Entlastungsbetrag und Abrechnung in Wittingen. Positana klärt auf." />
      <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-section">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">Häufige Fragen</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Hier finden Sie Antworten auf die wichtigsten Fragen rund um unsere Leistungen.
          </p>
        </div>

        <div className="max-w-2xl mx-auto fade-in-section">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-6 data-[state=open]:border-accent/30">
                <AccordionTrigger className="text-left text-lg hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
    </>
  );
};

export default FAQ;
