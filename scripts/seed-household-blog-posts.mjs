import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const parseEnvFile = (filename) => {
  const filePath = path.join(root, filename);
  if (!fs.existsSync(filePath)) {
    return {};
  }

  return Object.fromEntries(
    fs
      .readFileSync(filePath, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#") && line.includes("="))
      .map((line) => {
        const index = line.indexOf("=");
        const key = line.slice(0, index).trim();
        let value = line.slice(index + 1).trim();
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        return [key, value];
      }),
  );
};

const env = {
  ...parseEnvFile(".env.example"),
  ...parseEnvFile(".env"),
  ...parseEnvFile(".env.local"),
  ...process.env,
};

const required = ["PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"];
const missing = required.filter((key) => !env[key]);
if (missing.length > 0) {
  console.error(`Missing required environment values: ${missing.join(", ")}`);
  process.exit(1);
}

const supabase = createClient(env.PUBLIC_SUPABASE_URL.replace(/\/$/, ""), env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

const stripIndent = (value) => {
  const lines = value.replace(/^\n+/, "").replace(/\n+\s*$/, "").split("\n");
  const indents = lines
    .filter((line) => line.trim())
    .map((line) => line.match(/^\s*/)?.[0].length ?? 0);
  const minIndent = indents.length > 0 ? Math.min(...indents) : 0;
  return lines.map((line) => line.slice(minIndent)).join("\n").trim();
};

const estimateReadingTime = (markdown) => {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[[^\]]+\]\([^)]+\)/g, " ")
    .replace(/[#>*_\-[\]().,;:!?/\\|]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return Math.max(2, Math.ceil(words.length / 220));
};

const publishedAt = (date) => new Date(`${date}T12:00:00.000Z`).toISOString();

const posts = [
  {
    title: "Entlastungsbetrag nutzen: Haushaltshilfe in Wittingen gut planen",
    slug: "entlastungsbetrag-haushaltshilfe-wittingen",
    date: "2026-01-08",
    category: "Haushalt & Organisation",
    coverImage: "/blog/generated/2026-01-08-entlastungsbetrag-haushaltshilfe-wittingen.webp",
    excerpt:
      "Der monatliche Entlastungsbetrag kann Haushaltshilfe, Alltagsbegleitung und Fahrdienste finanzieren. Entscheidend ist eine Unterstützung, die wirklich zum Alltag passt.",
    content: stripIndent(`
      ## Was der Entlastungsbetrag ermöglicht

      Ab Pflegegrad 1 steht ein monatlicher Entlastungsbetrag zur Verfügung. Er ist dafür gedacht, Pflegebedürftige und Angehörige im Alltag zu entlasten. Für viele Familien in Wittingen ist er ein guter Einstieg, um regelmäßige Hilfe zu organisieren.

      Der Betrag kann für anerkannte Entlastungsangebote genutzt werden. Dazu gehören je nach Situation Haushaltshilfe, Alltagsbegleitung, Einkaufshilfe und Fahrdienste.

      ## Welche Aufgaben sinnvoll sind

      Am Anfang hilft eine ehrliche Liste: Was bleibt regelmäßig liegen? Was kostet besonders viel Kraft? Und welche Aufgaben übernehmen Angehörige bisher nebenbei?

      Typische Entlastung entsteht durch:

      - Reinigung, Wäsche und Ordnung
      - Einkäufe und Botengänge
      - Begleitung zu Terminen
      - Spaziergänge, Gespräche und Aktivierung
      - Fahrdienste zu Arzt, Therapie oder Besuch

      ## Direkte Abrechnung klären

      Positana Haushaltshilfe Wittingen berät, welche Leistungen in Ihrer Situation möglich sind und wie die Abrechnung mit der Pflegekasse laufen kann. Eine kurze Anfrage über [Kontakt](/kontakt) oder telefonisch unter [05831 7978](tel:058317978) reicht für den ersten Schritt.
    `),
  },
  {
    title: "Haushaltshilfe zu Hause: Welche Aufgaben wirklich entlasten",
    slug: "haushaltshilfe-aufgaben-entlastung",
    date: "2026-01-22",
    category: "Alltag im Alter",
    coverImage: "/blog/generated/2026-01-22-haushaltshilfe-aufgaben-entlastung.webp",
    excerpt:
      "Gute Haushaltshilfe beginnt nicht mit einer Standardliste, sondern mit den Aufgaben, die zu Hause regelmäßig Kraft kosten.",
    content: stripIndent(`
      ## Der Alltag zeigt den Bedarf

      Viele Menschen möchten so lange wie möglich im vertrauten Zuhause bleiben. Oft ist dafür keine große Veränderung nötig, sondern zuverlässige Hilfe bei wiederkehrenden Aufgaben.

      Besonders häufig geht es um Reinigung, Wäschepflege, Einkaufen, Müllentsorgung, leichte Gartenarbeiten oder das Vorbereiten von Mahlzeiten. Welche Unterstützung sinnvoll ist, hängt vom Haushalt, der Gesundheit und den vorhandenen Angehörigen ab.

      ## Feste Absprachen geben Sicherheit

      Gute Haushaltshilfe ist planbar. Es sollte klar sein, welche Aufgaben übernommen werden, wie oft jemand kommt und was bei Änderungen passiert. So entsteht Vertrauen und der Alltag wird ruhiger.

      Auch kleine Details zählen: Welche Reinigungsmittel werden genutzt? Wo liegt die Wäsche? Was soll beim Einkauf beachtet werden? Solche Absprachen verhindern Missverständnisse.

      ## Unterstützung anpassen

      Der Bedarf kann sich verändern. Nach Krankheit kann vorübergehend mehr Hilfe nötig sein, später vielleicht weniger. Deshalb lohnt es sich, die Unterstützung regelmäßig kurz zu überprüfen.

      Auf der Seite [Leistungen](/leistungen) finden Sie einen Überblick. Persönlich klären wir die passende Hilfe gern über [Kontakt](/kontakt).
    `),
  },
  {
    title: "Alltagsbegleitung: Mehr Sicherheit bei Terminen, Wegen und Gesprächen",
    slug: "alltagsbegleitung-sicherheit-termine",
    date: "2026-02-06",
    category: "Entlastung für Angehörige",
    coverImage: "/blog/generated/2026-02-06-alltagsbegleitung-sicherheit-termine.webp",
    excerpt:
      "Alltagsbegleitung hilft, wenn Wege unsicher werden oder regelmäßige Gesellschaft fehlt. Sie entlastet auch Angehörige spürbar.",
    content: stripIndent(`
      ## Wenn allein unterwegs sein schwerer wird

      Arzttermine, Behördengänge oder der Weg zur Apotheke können im Alter belastend werden. Nicht immer braucht es medizinische Hilfe. Oft reicht eine ruhige Begleitung, die Sicherheit gibt.

      Alltagsbegleitung kann auch zu Hause unterstützen: durch Gespräche, Vorlesen, Spaziergänge, Erinnerungshilfen oder gemeinsame kleine Aktivitäten.

      ## Angehörige planbar entlasten

      Viele Angehörige organisieren neben Beruf und Familie Termine, Einkäufe und Gesellschaft. Regelmäßige Alltagsbegleitung schafft feste Zeitfenster, in denen Verantwortung geteilt wird.

      Wichtig ist, dass die Begleitung zur Person passt. Manche Menschen wünschen Ruhe, andere Gespräche oder Aktivität. Wir stimmen das persönlich ab.

      ## Kombination mit Haushaltshilfe

      Häufig lässt sich Alltagsbegleitung gut mit Haushaltshilfe verbinden. Ein Einsatz kann zum Beispiel Einkauf, kleine Haushaltsaufgaben und einen Spaziergang umfassen. So wird Hilfe praktisch und menschlich zugleich.
    `),
  },
  {
    title: "Fahrdienste für Seniorinnen und Senioren: Mobil bleiben in Wittingen",
    slug: "fahrdienste-senioren-wittingen",
    date: "2026-02-20",
    category: "Haushalt & Organisation",
    coverImage: "/blog/generated/2026-02-20-fahrdienste-senioren-wittingen.webp",
    excerpt:
      "Fahrdienste können Arzttermine, Einkäufe und Besuche erleichtern. Gute Planung sorgt dafür, dass Wege ruhig und verlässlich ablaufen.",
    content: stripIndent(`
      ## Mobilität bedeutet Teilhabe

      Wer nicht mehr selbst fährt, verliert schnell ein Stück Selbstständigkeit. Fahrdienste helfen dabei, Termine wahrzunehmen, einzukaufen oder soziale Kontakte zu halten.

      Dabei geht es nicht nur um die Fahrt. Viele Menschen brauchen auch Unterstützung beim Ein- und Aussteigen, Orientierung vor Ort oder Begleitung bis zur Anmeldung.

      ## Typische Fahrten

      Häufig angefragt werden:

      - Arzttermine und Therapien
      - Einkaufsfahrten
      - Fahrten zur Apotheke
      - Besuche bei Familie und Freunden
      - Wege zu Behörden oder Beratungsstellen

      ## Vorher gut abstimmen

      Für eine verlässliche Fahrt sollten Ziel, Uhrzeit, Wartezeit und Begleitbedarf vorher geklärt sein. Dann lässt sich einschätzen, wie viel Zeit eingeplant werden muss.

      Positana Haushaltshilfe Wittingen berät zu Fahrdiensten und möglichen Kombinationen mit Alltagsbegleitung.
    `),
  },
  {
    title: "Angehörige entlasten: Hilfe im Haushalt auf mehrere Schultern verteilen",
    slug: "angehoerige-entlasten-haushaltshilfe",
    date: "2026-03-06",
    category: "Entlastung für Angehörige",
    coverImage: "/blog/generated/2026-03-06-angehoerige-entlasten-haushaltshilfe.webp",
    excerpt:
      "Wenn Angehörige dauerhaft Haushalt, Termine und Begleitung übernehmen, entsteht schnell Druck. Planbare Hilfe schützt Beziehungen und schafft Luft.",
    content: stripIndent(`
      ## Entlastung darf früh beginnen

      Viele Familien warten, bis die Belastung sehr groß ist. Dabei hilft Alltagshilfe oft gerade dann am meisten, wenn sie früh und regelmäßig eingeplant wird.

      Der erste Schritt ist eine Übersicht: Welche Aufgaben fallen täglich, wöchentlich und monatlich an? Dazu gehören Einkäufe, Reinigung, Wäsche, Fahrten, Anträge, Telefonate und emotionale Begleitung.

      ## Aufgaben sichtbar machen

      Wenn Aufgaben sichtbar sind, lassen sie sich besser verteilen. Manche Dinge bleiben gut in der Familie. Andere passen besser zu einer Haushaltshilfe oder Alltagsbegleitung.

      Feste Termine helfen, weil Angehörige nicht jedes Mal neu organisieren müssen. Auch die unterstützte Person weiß dann, worauf sie sich verlassen kann.

      ## Beratung ohne Druck

      Ein Beratungsgespräch schafft Überblick, ohne sofort alles festzulegen. Wir klären Bedarf, Pflegegrad, Entlastungsbetrag und mögliche Einsätze in Ruhe gemeinsam.
    `),
  },
];

for (const post of posts) {
  const payload = {
    title: post.title,
    slug: post.slug,
    category: post.category,
    excerpt: post.excerpt,
    content: post.content,
    cover_image_url: post.coverImage,
    cover_image_alt: `${post.title} - Positana Haushaltshilfe Wittingen`,
    author_name: "Positana Haushaltshilfe Team",
    reading_time_minutes: estimateReadingTime(post.content),
    published: true,
    published_at: publishedAt(post.date),
  };

  const { error } = await supabase.from("blog_posts").upsert(payload, {
    onConflict: "slug",
  });

  if (error) {
    console.error(`Failed to seed "${post.title}": ${error.message}`);
    process.exitCode = 1;
  } else {
    console.log(`Seeded "${post.title}"`);
  }
}
