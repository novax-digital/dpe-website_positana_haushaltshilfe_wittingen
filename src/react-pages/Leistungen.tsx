import { Link } from "react-router-dom";
import { Home, Users, Car, Wrench, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SEO from "@/components/SEO";

const sections = [
  {
    id: "haushaltshilfe",
    icon: Home,
    title: "Haushaltshilfe",
    description:
      "Wir übernehmen die täglichen Aufgaben, die Ihnen schwerfallen – damit Sie sich auf das konzentrieren können, was Ihnen wichtig ist.",
    examples: [
      "Reinigung der Wohnung und Fenster",
      "Wäsche waschen, bügeln und zusammenlegen",
      "Einkäufe planen und erledigen",
      "Mahlzeiten zubereiten",
      "Müll entsorgen und Ordnung halten",
      "Blumen gießen und leichte Gartenarbeit",
    ],
  },
  {
    id: "alltagsbegleitung",
    icon: Users,
    title: "Alltagsbegleitung",
    description:
      "Manchmal braucht es einfach jemanden an der Seite. Unsere Alltagsbegleiter schenken Zeit, Aufmerksamkeit und Sicherheit.",
    examples: [
      "Gemeinsame Spaziergänge",
      "Begleitung zu Arztterminen",
      "Unterstützung bei Behördengängen",
      "Gesellschaft leisten und Gespräche führen",
      "Vorlesen und gemeinsame Aktivitäten",
      "Erinnerungspflege und Gedächtnistraining",
    ],
  },
  {
    id: "fahrdienste",
    icon: Car,
    title: "Fahrdienste",
    description:
      "Mobil bleiben, auch ohne eigenes Auto. Wir bringen Sie sicher und bequem dorthin, wo Sie hin möchten.",
    examples: [
      "Fahrten zu Arztterminen",
      "Einkaufsfahrten",
      "Besuche bei Familie und Freunden",
      "Fahrten zu Therapien und Reha",
      "Begleitung bei längeren Ausflügen",
      "Botengänge",
    ],
  },
  {
    id: "hausmeisterdienst",
    icon: Wrench,
    title: "Hausmeisterdienst",
    description:
      "Damit Haus und Garten in Schuss bleiben: Wir übernehmen handwerkliche und körperlich anstrengende Aufgaben rund um Ihr Zuhause.",
    examples: [
      "Gartenpflege und Rasenmähen",
      "Hecke schneiden und Laub entfernen",
      "Winterdienst",
      "Kleine Reparaturen und Renovierungen",
      "Möbel umstellen",
      "Entrümpelungen",
    ],
  },
];

const Leistungen = () => {
  useScrollAnimation();

  return (
    <>
      <SEO title="Leistungen" description="Haushaltshilfe, Alltagsbegleitung, Fahrdienste und Hausmeisterdienst in Wittingen. Positana unterstützt Sie zuverlässig im Alltag." />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in-section">
            <h1 className="font-serif text-4xl md:text-5xl mb-4">Unsere Leistungen</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Jeder Mensch ist anders – deshalb passen wir unsere Unterstützung genau an Ihre Situation an.
            </p>
          </div>

          <div className="space-y-24">
            {sections.map((section, i) => (
              <div
                key={section.id}
                id={section.id}
                className="fade-in-section scroll-mt-32"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                      <section.icon className="w-8 h-8 text-accent" />
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl mb-4">{section.title}</h2>
                    <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                      {section.description}
                    </p>
                    <Link
                      to="/kontakt"
                      className="bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                    >
                      Beratung anfragen <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="bg-muted rounded-2xl p-8">
                      <h4 className="font-serif text-lg mb-4">Beispiele aus unserem Alltag</h4>
                      <ul className="space-y-3">
                        {section.examples.map((ex) => (
                          <li key={ex} className="flex items-start gap-3">
                            <span className="w-2 h-2 rounded-full bg-accent mt-2.5 shrink-0" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Leistungen;
