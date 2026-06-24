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
const image = (filename) => `/blog/generated/${filename}`;

const posts = [
  {
    title: "Ambulante Pflege zu Hause in Wittingen: Woran Angehörige den richtigen Zeitpunkt erkennen",
    slug: "ambulante-pflege-zuhause",
    date: "2026-01-08",
    category: "Pflege & Organisation",
    excerpt:
      "Ambulante Pflege beginnt oft nicht mit einem großen Einschnitt, sondern mit kleinen Veränderungen im Alltag. Diese Hinweise helfen Angehörigen bei der Einordnung.",
    cover_image_url: image("2026-01-08-ambulante-pflege-zuhause.webp"),
    cover_image_alt: "Pflegekraft spricht mit einer Seniorin zu Hause über Unterstützung im Alltag",
    content: stripIndent(`
      ## Kleine Veränderungen ernst nehmen

      Viele Familien in Wittingen merken nicht an einem einzelnen Tag, dass Unterstützung nötig wird. Häufig sind es mehrere kleine Beobachtungen: Medikamente werden vergessen, der Kühlschrank bleibt leer, die Körperpflege kostet sichtbar Kraft oder Angehörige machen sich nach jedem Telefonat Sorgen.

      Ambulante Pflege kann genau an diesem Punkt entlasten. Sie muss nicht bedeuten, dass jemand die Selbstständigkeit verliert. Im Gegenteil: Eine gut geplante Versorgung hilft oft dabei, den vertrauten Alltag zu Hause länger zu erhalten.

      ## Was ambulante Pflege leisten kann

      Zur [ambulanten Pflege in Wittingen](/pflege/ambulante-pflege-wittingen) gehören je nach Bedarf Grundpflege, Behandlungspflege, Haushaltshilfe, Alltagsbegleitung und Entlastung für Angehörige. Wichtig ist, dass die Unterstützung zur Situation passt und nicht nach einem starren Schema geplant wird.

      Typische Anlässe sind:

      - Hilfe beim Waschen, Anziehen oder bei der Mobilität
      - medizinische Maßnahmen nach ärztlicher Verordnung
      - Unterstützung nach einer Krankenhausentlassung
      - Entlastung, wenn Angehörige Beruf, Familie und Pflege kaum noch vereinbaren können

      ## Pflege im Raum Wittingen gut planen

      In einer ländlich geprägten Region wie Wittingen zählen klare Absprachen besonders. Einsatzzeiten, Fahrtwege, vorhandene Angehörige und ärztliche Verordnungen sollten früh zusammen betrachtet werden. So lässt sich realistischer einschätzen, welche Hilfe regelmäßig möglich ist.

      Ein guter erster Schritt ist ein Gespräch über den aktuellen Alltag: Was gelingt noch selbst? Was klappt nur mit viel Mühe? Wo entsteht Unsicherheit? Daraus entsteht ein Pflegeplan, der zu Hause, Familie und Pflegegrad passt.

      ## Nächster Schritt

      Wenn Sie unsicher sind, ob der richtige Zeitpunkt schon erreicht ist, muss daraus noch keine feste Entscheidung entstehen. Ein kurzes Beratungsgespräch sortiert die Lage. Positana Pflege Wittingen berät telefonisch unter [05831 7978](tel:058317978) oder über die [Kontaktseite](/kontakt).
    `),
  },
  {
    title: "Pflegegrad beantragen: So bereiten Sie den Antrag in Wittingen gut vor",
    slug: "pflegegrad-beantragen",
    date: "2026-01-22",
    category: "Pflege & Organisation",
    excerpt:
      "Ein Pflegegrad entscheidet darüber, welche Unterstützung finanziert werden kann. Mit guter Vorbereitung wird der Antrag für Angehörige deutlich übersichtlicher.",
    cover_image_url: image("2026-01-22-pflegegrad-beantragen.webp"),
    cover_image_alt: "Unterlagen für den Pflegegrad-Antrag liegen auf einem Tisch",
    content: stripIndent(`
      ## Warum der Pflegegrad so wichtig ist

      Der Pflegegrad ist die Grundlage für viele Leistungen der Pflegeversicherung. Er beeinflusst, welche Unterstützung finanziert werden kann und welche Budgets für Pflege, Betreuung oder Entlastung zur Verfügung stehen. Für Familien in Wittingen ist der Antrag deshalb oft der erste formale Schritt, wenn Hilfe zu Hause nötig wird.

      Gleichzeitig wirkt das Verfahren zunächst sperrig. Viele Angehörige fragen sich, was im Antrag stehen muss, wie die Begutachtung abläuft und welche Unterlagen hilfreich sind.

      ## Pflegebedarf im Alltag sammeln

      Hilfreich ist ein kurzer Überblick über typische Situationen der letzten Wochen. Notieren Sie nicht nur medizinische Diagnosen, sondern vor allem konkrete Einschränkungen im Alltag.

      Sinnvoll sind Beispiele zu:

      - Körperpflege, Anziehen und Toilettengang
      - Mobilität in der Wohnung und außerhalb
      - Medikamenten, Wundversorgung oder Messungen
      - Orientierung, Gedächtnis, Demenz oder nächtlicher Unruhe
      - Haushaltsführung, Ernährung und Sicherheit

      Diese Notizen helfen auch bei einer späteren [Pflegeberatung in Wittingen](/pflege/pflegeberatung-pflegegrad-wittingen), weil sie den tatsächlichen Unterstützungsbedarf greifbarer machen.

      ## Begutachtung ruhig vorbereiten

      Die Begutachtung soll zeigen, wie selbstständig jemand im Alltag ist. Angehörige sollten ehrlich beschreiben, welche Hilfe regelmäßig nötig ist. Es geht nicht darum, einen besonders guten Tag darzustellen, sondern den normalen Alltag mit seinen Schwierigkeiten.

      Legen Sie vorhandene Arztberichte, Medikamentenpläne, Krankenhausunterlagen und bereits genutzte Hilfsmittel bereit. Wenn Angehörige unterstützen, können auch sie im Gespräch schildern, welche Aufgaben sie übernehmen.

      ## Nach dem Bescheid Leistungen sortieren

      Nach Bewilligung eines Pflegegrads stellt sich die Frage, welche Leistungen sinnvoll sind. Je nach Situation kommen [Grundpflege](/pflege/grundpflege-wittingen), Haushaltshilfe, Entlastungsbetrag, Pflegesachleistungen oder Verhinderungspflege infrage.

      Positana Pflege Wittingen hilft dabei, den Bescheid praktisch einzuordnen und die nächsten Schritte zu planen. Eine erste Anfrage ist über [Kontakt](/kontakt) oder telefonisch unter [05831 7978](tel:058317978) möglich.
    `),
  },
  {
    title: "Behandlungspflege zu Hause: Was die Krankenkasse übernimmt",
    slug: "behandlungspflege-krankenkasse",
    date: "2026-02-06",
    category: "Pflege & Organisation",
    excerpt:
      "Behandlungspflege umfasst medizinische Leistungen auf ärztliche Verordnung. Wir erklären, was darunter fällt und wie die Versorgung zu Hause organisiert wird.",
    cover_image_url: image("2026-02-06-behandlungspflege-krankenkasse.webp"),
    cover_image_alt: "Pflegefachkraft bereitet medizinische Behandlungspflege zu Hause vor",
    content: stripIndent(`
      ## Was Behandlungspflege bedeutet

      Behandlungspflege ist medizinische Pflege zu Hause. Sie wird ärztlich verordnet und durch Pflegefachkräfte umgesetzt. Für viele Menschen in Wittingen ist sie wichtig, wenn nach Krankheit, Operation oder bei chronischen Erkrankungen regelmäßige medizinische Maßnahmen nötig sind.

      Anders als Grundpflege bezieht sich Behandlungspflege nicht auf Körperpflege oder Alltagshilfe, sondern auf konkrete medizinische Aufgaben.

      ## Typische Leistungen zu Hause

      Welche Maßnahmen möglich sind, hängt von der ärztlichen Verordnung und der Genehmigung durch die Krankenkasse ab. Häufig geht es um:

      - Medikamentengabe und Injektionen
      - Blutdruck- oder Blutzuckermessung
      - Wundversorgung und Verbandwechsel
      - An- und Ausziehen von Kompressionsstrümpfen
      - Versorgung von Katheter, Port oder Stoma nach Absprache

      Mehr zur Leistung finden Sie auch auf unserer Seite [Behandlungspflege in Wittingen](/pflege/behandlungspflege-wittingen).

      ## Verordnung, Krankenkasse und Start

      Der erste Schritt ist meist die ärztliche Verordnung häuslicher Krankenpflege. Diese wird bei der Krankenkasse eingereicht. Sobald die Versorgung geklärt ist, werden Einsatzzeiten, benötigte Materialien und Zuständigkeiten abgestimmt.

      Wichtig ist eine saubere Kommunikation zwischen Arztpraxis, Pflegebedürftigen, Angehörigen und Pflegedienst. Gerade bei Wunden, Medikamenten oder Messwerten sollte klar sein, wer informiert wird, wenn sich etwas verändert.

      ## Sicherheit für Angehörige

      Angehörige fühlen sich oft entlastet, wenn medizinische Aufgaben nicht nebenbei erledigt werden müssen. Behandlungspflege schafft Sicherheit und sorgt dafür, dass Verordnungen fachgerecht umgesetzt werden.

      Wenn Sie eine Verordnung haben oder unsicher sind, wie der Ablauf funktioniert, können Sie Positana Pflege Wittingen über die [Kontaktseite](/kontakt) erreichen.
    `),
  },
  {
    title: "Grundpflege im Alltag: Unterstützung mit Würde und festen Routinen",
    slug: "grundpflege-alltag",
    date: "2026-02-20",
    category: "Alltag im Alter",
    excerpt:
      "Grundpflege ist mehr als Hilfe beim Waschen oder Anziehen. Gute Pflege erhält Selbstständigkeit, Würde und vertraute Tagesabläufe.",
    cover_image_url: image("2026-02-20-grundpflege-alltag.webp"),
    cover_image_alt: "Pflegekraft unterstützt eine Seniorin respektvoll bei der Morgenroutine",
    content: stripIndent(`
      ## Grundpflege berührt den persönlichen Alltag

      Hilfe bei Körperpflege, Ankleiden oder Mobilität ist sehr persönlich. Deshalb geht es bei Grundpflege nicht nur um eine Aufgabe, sondern auch um Vertrauen, Ruhe und Respekt. Viele Menschen möchten so viel wie möglich selbst tun und nur dort Hilfe bekommen, wo sie wirklich nötig ist.

      In Wittingen planen wir Grundpflege deshalb nicht als starres Paket. Entscheidend ist, welche Unterstützung den Alltag stabilisiert und welche Gewohnheiten erhalten bleiben sollen.

      ## Typische Bereiche der Grundpflege

      Zur [Grundpflege in Wittingen](/pflege/grundpflege-wittingen) können verschiedene Hilfen gehören:

      - Unterstützung beim Waschen, Duschen oder bei der Mundpflege
      - Hilfe beim An- und Auskleiden
      - Mobilisation, Aufstehen, Hinsetzen oder sicheres Gehen
      - Unterstützung bei Mahlzeiten
      - Orientierung im Tagesablauf

      Gute Pflege achtet darauf, vorhandene Fähigkeiten einzubeziehen. Wer Teile selbst übernehmen kann, sollte diese Selbstständigkeit behalten.

      ## Feste Routinen geben Sicherheit

      Gerade ältere Menschen profitieren von klaren Abläufen. Eine vertraute Reihenfolge am Morgen, feste Absprachen und möglichst konstante Bezugspersonen können Unsicherheit reduzieren. Das gilt besonders, wenn Demenz, Angst oder körperliche Einschränkungen hinzukommen.

      Angehörige können helfen, indem sie Gewohnheiten beschreiben: Welche Uhrzeit passt? Was ist unangenehm? Welche Kleidung, Pflegeprodukte oder Rituale sind wichtig?

      ## Pflegegrad und Abrechnung klären

      Mit Pflegegrad können Leistungen der Grundpflege häufig über Pflegesachleistungen organisiert werden. Welche Möglichkeiten bestehen, hängt vom Pflegegrad und vom gewünschten Umfang ab. Auf der Seite [Abrechnung & Kosten](/abrechnung) erklären wir die Grundlagen.

      Für eine persönliche Einschätzung erreichen Sie Positana Pflege Wittingen telefonisch oder über [Kontakt](/kontakt).
    `),
  },
  {
    title: "Entlastungsbetrag 2026: 131 Euro monatlich sinnvoll einsetzen",
    slug: "entlastungsbetrag-nutzen",
    date: "2026-03-06",
    category: "Entlastung für Angehörige",
    excerpt:
      "Der Entlastungsbetrag kann pflegebedürftige Menschen und Angehörige spürbar unterstützen. Wichtig ist, ihn passend zum Alltag einzusetzen.",
    cover_image_url: image("2026-03-06-entlastungsbetrag-nutzen.webp"),
    cover_image_alt: "Angehörige und Pflegekraft planen Entlastungsleistungen am Küchentisch",
    content: stripIndent(`
      ## Was der Entlastungsbetrag ist

      Pflegebedürftige in häuslicher Pflege haben Anspruch auf einen Entlastungsbetrag von bis zu 131 Euro monatlich. Er ist zweckgebunden und soll Pflegebedürftige sowie Angehörige im Alltag entlasten.

      Wichtig ist: Das Geld wird in der Regel nicht einfach ausgezahlt. Es wird für anerkannte Entlastungsangebote genutzt und mit der Pflegekasse abgerechnet.

      ## Wofür der Betrag im Alltag helfen kann

      In Wittingen wird der Entlastungsbetrag häufig dann interessant, wenn Angehörige regelmäßig kleine, aber belastende Aufgaben auffangen. Je nach Voraussetzung kann er zum Beispiel für [Haushaltshilfe und Alltagsbegleitung](/pflege/haushaltshilfe-alltagsbegleitung-wittingen) genutzt werden.

      Typische Einsatzbereiche sind:

      - Unterstützung im Haushalt und beim Einkauf
      - Begleitung im Alltag oder zu Terminen
      - Betreuung und Aktivierung
      - Entlastung pflegender Angehöriger

      Gerade bei Pflegegrad 1 ist der Entlastungsbetrag oft eine erste Möglichkeit, Hilfe zu organisieren, bevor umfangreichere Pflegeleistungen nötig werden.

      ## Warum frühe Planung sinnvoll ist

      Viele Familien lassen den Entlastungsbetrag monatelang ungenutzt, weil unklar ist, welche Leistungen möglich sind. Dabei kann eine regelmäßige kleine Entlastung viel bewirken: ein fester Einkaufstermin, Begleitung im Alltag oder eine verlässliche Pause für Angehörige.

      Klären Sie früh, welche Anerkennung und Abrechnung erforderlich ist. So vermeiden Sie, dass Leistungen privat bezahlt werden, obwohl ein Budget vorhanden wäre.

      ## Beratung in Wittingen

      Positana Pflege Wittingen hilft dabei, passende Unterstützung zu finden und die Abrechnung verständlich zu sortieren. Für Fragen zum Entlastungsbetrag erreichen Sie uns über [Kontakt](/kontakt) oder telefonisch unter [05831 7978](tel:058317978).
    `),
  },
  {
    title: "Verhinderungspflege in Wittingen: Eine Pause für Angehörige gut organisieren",
    slug: "verhinderungspflege-angehoerige",
    date: "2026-03-20",
    category: "Entlastung für Angehörige",
    excerpt:
      "Pflegende Angehörige brauchen Erholung. Verhinderungspflege kann helfen, Versorgung zuverlässig abzusichern, wenn Angehörige ausfallen oder eine Pause benötigen.",
    cover_image_url: image("2026-03-20-verhinderungspflege-angehoerige.webp"),
    cover_image_alt: "Pflegekraft übernimmt Betreuung, während Angehörige entlastet werden",
    content: stripIndent(`
      ## Angehörige brauchen verlässliche Pausen

      Häusliche Pflege lebt oft vom Einsatz der Familie. Das ist wertvoll, kann aber auf Dauer anstrengend werden. Termine, Krankheit, Urlaub oder einfach Erholung lassen sich besser planen, wenn Vertretung möglich ist.

      [Verhinderungspflege in Wittingen](/pflege/verhinderungspflege-wittingen) kann helfen, die Versorgung zu Hause abzusichern, wenn die private Pflegeperson vorübergehend verhindert ist.

      ## Was seit 2025 wichtig ist

      Seit dem 1. Juli 2025 gibt es für Verhinderungspflege und Kurzzeitpflege einen gemeinsamen Jahresbetrag. Dadurch lassen sich beide Leistungsarten flexibler kombinieren. Für Angehörige bedeutet das: Es lohnt sich, die Möglichkeiten rechtzeitig mit der Pflegekasse und dem Pflegedienst zu besprechen.

      Die genauen Voraussetzungen hängen vom Pflegegrad, der bisherigen Pflegesituation und den bereits genutzten Leistungen ab.

      ## Stundenweise Entlastung planen

      Verhinderungspflege muss nicht immer eine lange Abwesenheit bedeuten. Häufig hilft schon stundenweise Entlastung: ein Arzttermin, ein freier Nachmittag, ein Besuch bei Freunden oder Zeit für eigene Erledigungen.

      Damit das ruhig funktioniert, sollten diese Punkte geklärt sein:

      - Welche Aufgaben müssen während der Zeit übernommen werden?
      - Gibt es Medikamente, Mobilitätshilfen oder besondere Gewohnheiten?
      - Welche Tageszeit ist für die pflegebedürftige Person angenehm?
      - Welche Unterlagen braucht die Pflegekasse?

      ## Früh ansprechen statt zu spät reagieren

      Viele Angehörige warten, bis sie erschöpft sind. Besser ist es, Entlastung als festen Bestandteil guter Pflege zu verstehen. Ein Gespräch mit Positana Pflege Wittingen kann helfen, verfügbare Optionen zu sortieren. Schreiben Sie uns über [Kontakt](/kontakt) oder rufen Sie unter [05831 7978](tel:058317978) an.
    `),
  },
  {
    title: "Wohnumfeld sicher gestalten: Hausmeisterdienst und kleine Hilfen zu Hause",
    slug: "wohnumfeld-sicher-gestalten",
    date: "2026-04-07",
    category: "Alltag im Alter",
    excerpt:
      "Ein sicheres Zuhause entsteht oft durch kleine praktische Hilfen: freie Wege, weniger Stolperfallen, Gartenpflege und Unterstützung rund ums Haus.",
    cover_image_url: image("2026-04-07-wohnumfeld-sicher-zuhause.webp"),
    cover_image_alt: "Helles seniorengerechtes Zuhause mit sicherem Wohnumfeld",
    content: stripIndent(`
      ## Warum das Wohnumfeld zur Pflege gehört

      Pflege zu Hause endet nicht bei Medikamenten oder Körperpflege. Auch das Wohnumfeld entscheidet darüber, ob Menschen sich sicher bewegen können und ob Angehörige entlastet werden. Lose Teppiche, dunkle Wege, volle Kellerräume oder ein rutschiger Eingangsbereich können den Alltag unnötig erschweren.

      Gerade in Wittingen und Umgebung wohnen viele ältere Menschen in Häusern mit Garten, Hof oder mehreren Etagen. Dort sammeln sich praktische Aufgaben, die irgendwann zu schwer werden.

      ## Kleine Anpassungen mit großer Wirkung

      Oft braucht es keine große Umbaumaßnahme. Schon einfache Schritte verbessern die Sicherheit:

      - Laufwege freiräumen und Stolperfallen reduzieren
      - gute Beleuchtung an Eingang, Flur und Treppe
      - häufig genutzte Dinge griffbereit lagern
      - Garten, Laub und Winterdienst zuverlässig organisieren

      Wenn körperlich anstrengende Aufgaben liegen bleiben, kann ein [Hausmeisterdienst in Wittingen](/pflege/hausmeisterdienst-wittingen) sinnvoll sein.

      ## Praktische Entlastung für Angehörige

      Angehörige wohnen nicht immer in der Nähe oder können nicht jede Reparatur, Gartenarbeit oder Entrümpelung übernehmen. Dann hilft es, praktische Unterstützung planbar zu machen. Das schafft mehr Sicherheit für die pflegebedürftige Person und weniger Druck für die Familie.

      Hausmeisterdienst, Haushaltshilfe und Pflegeleistungen können gemeinsam betrachtet werden. So entsteht ein Unterstützungssystem, das nicht nur medizinisch, sondern auch alltagspraktisch denkt.

      ## Beratung zur passenden Hilfe

      Wenn Sie unsicher sind, welche Aufgaben übernommen werden können, sprechen Sie uns an. Positana Pflege Wittingen berät zu Pflege, Haushaltshilfe und praktischer Unterstützung rund ums Zuhause über die [Kontaktseite](/kontakt).
    `),
  },
  {
    title: "Sturzprophylaxe zu Hause: Kleine Anpassungen mit großer Wirkung",
    slug: "sturzprophylaxe-zuhause",
    date: "2026-04-21",
    category: "Alltag im Alter",
    excerpt:
      "Stürze lassen sich nicht immer verhindern, aber viele Risiken können zu Hause deutlich reduziert werden. Schon kleine Veränderungen helfen.",
    cover_image_url: image("2026-04-21-sturzprophylaxe-zuhause.webp"),
    cover_image_alt: "Pflegekraft achtet mit einer Seniorin auf sichere Wege in der Wohnung",
    content: stripIndent(`
      ## Sturzrisiken entstehen oft schleichend

      Ein Sturz passiert schnell, aber die Ursachen entwickeln sich häufig über Wochen oder Monate. Unsicherheit beim Gehen, schlechtes Licht, Medikamente, rutschige Teppiche oder Eile im Bad können zusammen ein Risiko ergeben.

      Für ältere Menschen in Wittingen ist Sturzprophylaxe deshalb ein wichtiges Thema, wenn die Selbstständigkeit zu Hause erhalten bleiben soll.

      ## Die Wohnung Schritt für Schritt prüfen

      Angehörige können gemeinsam mit der betroffenen Person durch die Wohnung gehen und typische Gefahrenstellen prüfen:

      - Teppiche, Kabel und Schwellen
      - Badezimmer, Dusche und Toilette
      - Treppen, Flur und Eingangsbereich
      - Beleuchtung am Abend und in der Nacht
      - Schuhe, Gehhilfen und Sitzmöglichkeiten

      Kleine Anpassungen wirken oft sofort. Ein Haltegriff, eine bessere Lampe oder freie Laufwege können mehr Sicherheit bringen.

      ## Pflege und Bewegung zusammendenken

      [Grundpflege](/pflege/grundpflege-wittingen) kann auch bedeuten, Mobilität bewusst zu erhalten: sicher aufstehen, Wege langsam üben, Hilfsmittel richtig nutzen und Tagesabläufe so planen, dass keine unnötige Eile entsteht.

      Wenn Medikamente, Blutdruck oder Schwindel eine Rolle spielen, sollte zusätzlich ärztlich abgeklärt werden, welche Ursachen dahinterstehen.

      ## Unterstützung früh organisieren

      Sturzprophylaxe ist am besten, bevor etwas passiert. Positana Pflege Wittingen kann im Rahmen der Beratung Hinweise sammeln, Angehörige entlasten und passende Hilfen im Alltag abstimmen. Kontaktieren Sie uns gerne über [Kontakt](/kontakt).
    `),
  },
  {
    title: "Demenz im Alltag: Orientierung, Ruhe und vertraute Routinen schaffen",
    slug: "demenz-alltag-routinen",
    date: "2026-05-08",
    category: "Alltag im Alter",
    excerpt:
      "Bei Demenz helfen klare Strukturen, vertraute Gegenstände und ruhige Kommunikation. Angehörige können den Alltag mit kleinen Maßnahmen spürbar erleichtern.",
    cover_image_url: image("2026-05-08-demenz-alltag-routinen.webp"),
    cover_image_alt: "Seniorin mit Demenz erlebt ruhige Begleitung in vertrauter Umgebung",
    content: stripIndent(`
      ## Vertrautheit gibt Halt

      Demenz verändert den Alltag nicht nur für die betroffene Person, sondern auch für Angehörige. Orientierung, Gedächtnis und Kommunikation werden schwieriger. Gleichzeitig bleiben vertraute Routinen, Gesten und Orte oft lange wichtig.

      In der häuslichen Umgebung kann viel Sicherheit entstehen, wenn Abläufe klar, ruhig und wiedererkennbar bleiben.

      ## Routinen bewusst gestalten

      Hilfreich sind einfache Strukturen, die jeden Tag ähnlich ablaufen. Dazu gehören feste Zeiten für Mahlzeiten, Körperpflege, Ruhephasen und Spaziergänge. Auch gut sichtbare Kalender, beschriftete Schränke oder vertraute Fotos können Orientierung geben.

      Angehörige sollten nicht zu viele Dinge gleichzeitig erklären. Kurze Sätze, Blickkontakt und Geduld helfen mehr als Korrekturen oder Diskussionen.

      ## Entlastung für Familien

      Demenz kann Angehörige stark belasten, weil Betreuung oft dauerhaft Aufmerksamkeit verlangt. [Haushaltshilfe und Alltagsbegleitung](/pflege/haushaltshilfe-alltagsbegleitung-wittingen) können helfen, regelmäßige Entlastung zu schaffen.

      Besonders wertvoll sind feste Bezugspersonen, die die Gewohnheiten kennen und nicht jedes Mal neu erklärt werden müssen.

      ## Wenn Pflege hinzukommt

      Wird zusätzlich Unterstützung bei Körperpflege, Medikamenten oder Mobilität nötig, sollte die Versorgung ruhig geplant werden. Kleine Schritte sind oft besser als plötzliche große Veränderungen.

      Positana Pflege Wittingen berät Angehörige persönlich, welche Unterstützung im Alltag möglich ist. Eine Anfrage ist über [Kontakt](/kontakt) möglich.
    `),
  },
  {
    title: "Nach dem Krankenhaus: Pflege zu Hause in Wittingen schnell organisieren",
    slug: "krankenhausentlassung-pflege-zuhause",
    date: "2026-05-22",
    category: "Pflege & Organisation",
    excerpt:
      "Nach einem Krankenhausaufenthalt muss Pflege oft kurzfristig organisiert werden. Mit klarer Vorbereitung gelingt der Übergang nach Hause ruhiger.",
    cover_image_url: image("2026-05-22-krankenhausentlassung-pflege.webp"),
    cover_image_alt: "Angehörige planen nach einer Krankenhausentlassung Pflege zu Hause",
    content: stripIndent(`
      ## Entlassung kommt oft schneller als erwartet

      Nach einem Krankenhausaufenthalt ist die Freude über die Rückkehr nach Hause groß. Gleichzeitig entstehen viele Fragen: Wer hilft beim Aufstehen? Sind Medikamente vorbereitet? Muss ein Verband gewechselt werden? Gibt es einen Pflegegrad oder eine ärztliche Verordnung?

      Je früher diese Punkte sortiert werden, desto ruhiger gelingt der Start zu Hause.

      ## Wichtige Unterlagen bereithalten

      Für die Organisation der Pflege in Wittingen sind vor allem diese Unterlagen hilfreich:

      - Entlassbrief und Medikamentenplan
      - ärztliche Verordnung für Behandlungspflege, falls vorhanden
      - Informationen zu Wunden, Mobilität oder Hilfsmitteln
      - Pflegegrad-Bescheid oder laufender Antrag
      - Kontaktdaten von Angehörigen und Arztpraxis

      Falls medizinische Maßnahmen nötig sind, kann [Behandlungspflege](/pflege/behandlungspflege-wittingen) ein zentraler Baustein sein.

      ## Den ersten Tagen Struktur geben

      Direkt nach der Entlassung braucht der Alltag häufig mehr Unterstützung als später. Planen Sie Mahlzeiten, Wege in der Wohnung, Körperpflege, Medikamente und Kontrolltermine möglichst konkret.

      Auch Angehörige sollten nicht alles allein übernehmen. Eine klare Aufgabenverteilung verhindert Überforderung und reduziert das Risiko, dass wichtige Dinge vergessen werden.

      ## Beratung vor oder direkt nach Entlassung

      Positana Pflege Wittingen kann helfen, kurzfristig zu prüfen, welche Leistungen möglich und sinnvoll sind. Nehmen Sie Kontakt auf, sobald ein Entlasstermin absehbar ist: über [Kontakt](/kontakt) oder telefonisch unter [05831 7978](tel:058317978).
    `),
  },
  {
    title: "Angehörige entlasten: Pflege auf mehrere Schultern verteilen",
    slug: "angehoerige-entlasten-pflege-aufteilen",
    date: "2026-06-06",
    category: "Entlastung für Angehörige",
    excerpt:
      "Pflege gelingt langfristig besser, wenn Aufgaben klar verteilt werden. Angehörige, Pflegedienst und Umfeld können gemeinsam ein stabiles Netz bilden.",
    cover_image_url: image("2026-06-06-angehoerige-entlasten.webp"),
    cover_image_alt: "Familie und Pflegekraft besprechen gemeinsam einen Pflegeplan",
    content: stripIndent(`
      ## Pflege darf nicht an einer Person hängen

      In vielen Familien übernimmt eine Person den größten Teil der Pflege. Anfangs wirkt das selbstverständlich. Mit der Zeit kann daraus aber eine Dauerbelastung werden, die kaum noch Pausen zulässt.

      Gute Pflege braucht ein Netz. Angehörige, Nachbarn, Pflegedienst, Arztpraxis und weitere Hilfen können gemeinsam dafür sorgen, dass Verantwortung nicht allein getragen wird.

      ## Aufgaben sichtbar machen

      Der erste Schritt ist eine ehrliche Liste: Was fällt täglich, wöchentlich und monatlich an? Dazu gehören nicht nur Körperpflege oder Medikamente, sondern auch Telefonate, Einkäufe, Fahrten, Haushalt, Anträge und emotionale Begleitung.

      Wenn diese Aufgaben sichtbar sind, lassen sie sich besser verteilen. Manche Dinge können Angehörige übernehmen, andere passen besser zu einem Pflegedienst oder zu [Alltagsbegleitung](/pflege/haushaltshilfe-alltagsbegleitung-wittingen).

      ## Regelmäßige Entlastung einplanen

      Entlastung sollte nicht erst beginnen, wenn jemand erschöpft ist. Feste freie Zeiten, Verhinderungspflege, Haushaltshilfe oder ein klarer Pflegeplan helfen, den Alltag stabil zu halten.

      Gerade in Wittingen und Umgebung ist gute Planung wichtig, damit Wege, Einsatzzeiten und familiäre Unterstützung zusammenpassen.

      ## Gemeinsam statt allein entscheiden

      Eine Pflegeberatung kann helfen, die Situation ohne Druck zu sortieren. Positana Pflege Wittingen berät zu Leistungen, Pflegegrad, Entlastungsbetrag und möglichen Einsätzen. Melden Sie sich gerne über [Kontakt](/kontakt), wenn Sie Pflege auf mehrere Schultern verteilen möchten.
    `),
  },
  {
    title: "Hitze im Sommer: Seniorinnen und Senioren im Pflegealltag schützen",
    slug: "hitze-sommer-senioren-pflege",
    date: "2026-06-20",
    category: "Alltag im Alter",
    excerpt:
      "Heiße Tage können ältere Menschen stark belasten. Mit einfachen Routinen lassen sich Flüssigkeit, Raumklima und Wohlbefinden besser im Blick behalten.",
    cover_image_url: image("2026-06-20-hitze-sommer-pflege.webp"),
    cover_image_alt: "Pflegekraft reicht einer Seniorin im Sommer ein Glas Wasser",
    content: stripIndent(`
      ## Warum Hitze im Alter belastet

      Ältere Menschen spüren Durst oft weniger deutlich. Gleichzeitig können Medikamente, Erkrankungen oder eingeschränkte Mobilität dazu führen, dass Hitze schneller zur Belastung wird. Heiße Sommertage sollten deshalb im Pflegealltag bewusst vorbereitet werden.

      Für Angehörige ist wichtig: Nicht erst reagieren, wenn jemand deutlich erschöpft wirkt. Besser sind kleine Routinen über den ganzen Tag.

      ## Flüssigkeit sichtbar machen

      Stellen Sie Getränke gut erreichbar bereit und prüfen Sie regelmäßig, ob tatsächlich getrunken wurde. Viele Menschen trinken mehr, wenn kleine Mengen über den Tag verteilt angeboten werden.

      Hilfreich sind:

      - Wasser, ungesüßter Tee oder verdünnte Saftschorlen
      - leichte Mahlzeiten mit Obst oder Gemüse
      - Trinkplan bei Vergesslichkeit
      - Rücksprache mit Arztpraxis bei Trinkmengenbegrenzung

      Bei Demenz oder starker Vergesslichkeit kann [Alltagsbegleitung](/pflege/haushaltshilfe-alltagsbegleitung-wittingen) helfen, Routinen zu stabilisieren.

      ## Wohnung und Tagesablauf anpassen

      Lüften Sie früh morgens oder spät abends und halten Sie Räume tagsüber möglichst kühl. Körperlich anstrengende Tätigkeiten sollten auf kühlere Zeiten gelegt werden. Auch leichte Kleidung, lauwarme Waschungen und Ruhepausen können helfen.

      Wenn Pflegeeinsätze stattfinden, sollten Beobachtungen wie Schwindel, Unruhe, trockene Schleimhäute oder ungewöhnliche Müdigkeit ernst genommen werden.

      ## Unterstützung im Sommer

      Positana Pflege Wittingen unterstützt Angehörige dabei, Pflege und Betreuung auch an heißen Tagen verlässlich zu organisieren. Für Beratung zu Alltagshilfe, Grundpflege oder Pflegeplanung erreichen Sie uns über [Kontakt](/kontakt) oder unter [05831 7978](tel:058317978).
    `),
  },
];

const preparedPosts = posts.map((post) => {
  const published_at = publishedAt(post.date);
  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    author_name: "Positana Pflege Team",
    cover_image_url: post.cover_image_url,
    cover_image_alt: post.cover_image_alt,
    reading_time_minutes: estimateReadingTime(post.content),
    published: true,
    published_at,
    created_at: published_at,
    updated_at: new Date().toISOString(),
  };
});

const obsoleteSlugs = ["betreutes-wohnen-hildesheim"];

const { error: deleteError } = await supabase.from("blog_posts").delete().in("slug", obsoleteSlugs);
if (deleteError) {
  throw deleteError;
}

const { error: upsertError } = await supabase
  .from("blog_posts")
  .upsert(preparedPosts, { onConflict: "slug" });

if (upsertError) {
  throw upsertError;
}

const { data, error: selectError } = await supabase
  .from("blog_posts")
  .select("title, slug, published_at")
  .in("slug", preparedPosts.map((post) => post.slug))
  .order("published_at", { ascending: false });

if (selectError) {
  throw selectError;
}

console.log(`Seeded ${data?.length ?? 0} Wittingen Ratgeber posts.`);
for (const post of data ?? []) {
  console.log(`- ${post.published_at.slice(0, 10)} ${post.slug}`);
}
