import { Heart, Shield, MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SEO from "@/components/SEO";

const UeberUns = () => {
  useScrollAnimation();

  return (
    <>
      <SEO title="Über uns" description="Positana Haushaltshilfe - seit 1993 Ihr verlässlicher Partner für Senioren in Wittingen. Erfahren Sie mehr über unser Team und unsere Werte." />
      <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 fade-in-section">
          <h1 className="font-serif text-4xl md:text-5xl mb-6">Über uns</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Positana Haushaltshilfe steht seit 1993 für fürsorgliche Unterstützung im Alltag. Was als kleine Initiative begann, ist heute ein verlässlicher Partner für Familien in der Region Wittingen.
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-20 fade-in-section space-y-6">
          <p className="text-lg leading-relaxed">
            In Wittingen arbeiten ortsansässige Mitarbeitende für Seniorinnen, Senioren und Menschen mit Pflegegrad. Sie kennen die Region, die Wege und die Menschen, die hier zu Hause sind.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Unser Ziel ist es, Menschen so zu unterstützen, dass sie ihren Alltag angenehm, sicher und selbstbestimmt erleben können. Dabei legen wir großen Wert auf Wünsche, Vorlieben und Diskretion.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: Heart,
              title: "Menschlichkeit",
              text: "Wir begegnen jedem Menschen mit Wärme und Respekt – denn gute Betreuung kommt von Herzen.",
            },
            {
              icon: Shield,
              title: "Verlässlichkeit",
              text: "Pünktlich, verbindlich und beständig. Auf uns können Sie sich verlassen.",
            },
            {
              icon: MapPin,
              title: "Regionale Nähe",
              text: "Wir kennen die Region und ihre Menschen. Kurze Wege, persönliche Beziehungen.",
            },
          ].map((value) => (
            <div key={value.title} className="fade-in-section text-center p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
    </>
  );
};

export default UeberUns;
