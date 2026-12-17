import type { DiaphragmPumpEngineeringArticleCopy, EngineeringArticleSection } from "./diaphragm-pump-engineering-article.types";

export const germanPtfeSlug = "what-is-ptfe-tubing";

// Keep the IDs with the German sections so previously shared deep links survive reordering.
const sections: (EngineeringArticleSection & { id: string })[] = [
  {
    id: "foreach-sizes",
    title: "Welche Maße und Datenblattangaben brauche ich für einen PTFE-Schlauch?",
    tocLabel: "Maße und Datenblatt",
    blocks: [
      {
        type: "paragraph",
        text: "Bei den Baureihen TH1 und TH2 reichen die Innendurchmesser (ID) von 0,5 bis 4,0 mm und die Außendurchmesser (AD) von 1,6 bis 6,0 mm. Welche Kombinationen und Farben erhältlich sind, zeigt die Modellauswahl."
      },
      {
        type: "table",
        headers: ["Modell · Art.-Nr.", "ID × AD (mm)", "Wand (mm)", "Farbe", "Rollenlänge"],
        rows: [
          ["TH2-PTFE-N-05-16-100M · 436094", "0,5 × 1,6", "0,55", "Natur", "100 m"],
          ["TH1-PTFE-N-08-16-100FT · 436013", "0,8 × 1,6", "0,40", "Natur", "100 ft"],
          ["TH1-PTFE-B-08-16-100M · 436011", "0,8 × 1,6", "0,40", "Schwarz", "100 m"],
          ["TH2-PTFE-N-40-60-100M · 439093", "4,0 × 6,0", "1,00", "Natur", "100 m"]
        ]
      },
      {
        type: "paragraph",
        text: "Die angegebenen Wanddicken sind berechnet. Dazu wird die Differenz zwischen dem nominellen Außen- und Innendurchmesser halbiert. Achten Sie bei 0,8 × 1,6 mm auf die Einheit der Rollenlänge. Die naturfarbene Rolle in der Tabelle enthält 100 ft (30,48 m), die schwarze 100 m."
      },
      {
        type: "links",
        ordered: true,
        items: [
          {
            label: "PTFE-Schlauch nach Modell und Artikelnummer auswählen",
            href: "/de/products/tubing/ptfe-tubing/details/"
          },
          {
            label: "PTFE im Produktkatalog (PDF, Englisch, S. 27)",
            href: "/downloads/resources/catalogs/en/EN-B0BED2006-JIAN.pdf#page=27",
            hrefLang: "en"
          }
        ]
      },
      {
        type: "notice",
        label: "Technisches Datenblatt anfordern",
        text: "Geben Sie die vollständige Modellbezeichnung und die Einsatzbedingungen an. Der Katalog gibt einen Überblick über den Werkstoff. Für die Auslegung benötigen Sie zusätzlich den zulässigen Betriebsdruck bei Ihrer Temperatur, die Maßtoleranzen und den Mindestbiegeradius der gewählten Ausführung."
      }
    ]
  },
  {
    id: "temperature-pressure",
    title: "Welche Temperatur und welchen Druck hält ein PTFE-Schlauch aus?",
    tocLabel: "Temperatur und Druck",
    blocks: [
      {
        type: "paragraph",
        text: "Für die Temperaturbeständigkeit des Werkstoffs PTFE gibt FOREACH als oberen Richtwert 260 °C an. Die zulässige Betriebstemperatur einer konfektionierten Leitung kann deutlich niedriger liegen. Entscheidend sind Medium, Einwirkdauer, Druck, Schlauchabmessungen, Fittings und Dichtungen."
      },
      {
        type: "table",
        headers: ["Angabe im Datenblatt", "Wofür gilt der Wert?"],
        rows: [
          ["Betriebsdruck", "Zulässiger Druck für die angegebenen Betriebsbedingungen. Prüfen Sie, für welche Temperatur und welches Medium der Wert gilt."],
          ["Spitzendruck", "Kurzzeitige Druckspitzen können etwa beim Schalten eines Ventils auftreten. Klären Sie die zulässige Höhe, Dauer und Häufigkeit."],
          ["Berstdruck", "Druck, bei dem ein Prüfmuster unter definierten Bedingungen versagt. Er eignet sich nicht als zulässiger Dauerbetriebsdruck."],
          ["Unterdruck", "Auf der Saugseite kann sich der Querschnitt verengen. Prüfen Sie die Leitung bei der vorgesehenen Temperatur und im engsten Bogen."]
        ]
      },
      {
        type: "paragraph",
        text: "Bei 1,6 mm Außendurchmesser sinkt die nominelle Wanddicke von 0,55 auf 0,40 mm, wenn Sie den Innendurchmesser von 0,5 auf 0,8 mm erhöhen. Übernehmen Sie die Druckfreigabe der ersten Abmessung daher nicht für die zweite. Lassen Sie die Kombination aus Temperatur und Druck für die gesamte Leitung einschließlich beider Anschlüsse bestätigen."
      }
    ]
  },
  {
    id: "diameter-pressure-drop",
    title: "Wie beeinflusst der Innendurchmesser Druckverlust und Füllvolumen?",
    tocLabel: "Druckverlust und Volumen",
    blocks: [
      {
        type: "paragraph",
        text: "Angenommen, eine Dosierpumpe fördert 1 ml/min durch einen 1 m langen, geraden Schlauch. Die dynamische Viskosität der Flüssigkeit beträgt 1 mPa·s. Unter diesen Bedingungen ergeben sich für drei Innendurchmesser folgende Rechenwerte."
      },
      {
        type: "table",
        headers: ["Innendurchmesser", "Druckverlust Δp", "Innenvolumen V"],
        rows: [
          ["0,5 mm", "10,86 kPa", "0,196 ml"],
          ["0,8 mm", "1,66 kPa", "0,503 ml"],
          ["1,0 mm", "0,68 kPa", "0,785 ml"]
        ]
      },
      {
        type: "paragraph",
        text: "Verdoppeln Sie den Innendurchmesser von 0,5 auf 1,0 mm, sinkt der Druckverlust auf ein Sechzehntel und das Innenvolumen vervierfacht sich. Wie viel Spülflüssigkeit Sie tatsächlich benötigen, hängt auch von der Durchmischung, den Ventilen und dem zulässigen Restgehalt ab."
      },
      {
        type: "formula",
        expression: "Δp = 128 μ L Q / (π d⁴)   und   V = π d² L / 4",
        note: "Für eine stationäre, voll ausgebildete laminare Strömung einer inkompressiblen newtonschen Flüssigkeit in einem starren Rundrohr. Setzen Sie die dynamische Viskosität μ in Pa·s, Länge L und Innendurchmesser d in m sowie den Volumenstrom Q in m³/s ein. Sie erhalten Δp in Pa und V in m³. Die Rechnung erfasst nur das gerade Rohr."
      },
      {
        type: "paragraph",
        text: "Auch die Maßtoleranz zählt. Bei einem angenommenen Innendurchmesser von 0,500 ± 0,025 mm weicht der Strömungswiderstand rechnerisch um etwa −18 % bis +23 % vom Nennwert ab. Die Toleranz dient hier als Rechenbeispiel. Der Dosierfehler lässt sich daraus allein nicht ableiten."
      },
      {
        type: "links",
        ordered: true,
        items: [
          {
            label: "Druckverlust für Ihre Leitung berechnen",
            href: "/de/resources/calculators/fluid-resistance/"
          }
        ]
      }
    ]
  },
  {
    id: "bend-radius",
    title: "Welchen Biegeradius braucht ein PTFE-Schlauch?",
    tocLabel: "Biegeradius",
    blocks: [
      {
        type: "paragraph",
        text: "Der Mindestbiegeradius hängt von den Abmessungen, der Schlauchausführung und der Temperatur ab. Fragen Sie für beengte Einbauräume nach dem Wert für das konkrete Modell. Geben Sie an, ob der Schlauch fest verlegt ist oder sich beispielsweise mit einer Probennadel bewegt."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Markieren Sie den engsten Bogen in der Einbauzeichnung. Vergleichen Sie den vorhandenen Radius mit dem freigegebenen Wert und verwenden Sie dabei dieselbe Bezugslinie.",
          "Kontrollieren Sie den Schlauch direkt hinter dem Fitting und an den Haltern. Eine abgeflachte Stelle oder ein Knick kann den Durchfluss begrenzen.",
          "Vergleichen Sie den Druckverlust bei gleichem Volumenstrom vor und nach dem Einbau. Bei bewegten Leitungen prüfen Sie den gesamten Verfahrweg."
        ]
      }
    ]
  },
  {
    id: "fittings-creep",
    title: "Welche Fittings passen zu einem PTFE-Schlauch mit 1,6 mm Außendurchmesser?",
    tocLabel: "Fittings und Dichtheit",
    blocks: [
      {
        type: "paragraph",
        text: "1/16 Zoll entsprechen 1,5875 mm. Ob ein Fitting für 1/16 Zoll auch mit einem 1,6-mm-Schlauch dichtet, hängt vom zugelassenen Klemmbereich und von der Außendurchmessertoleranz ab. Prüfen Sie zusätzlich Gewinde, Dichtsitz und Einstecktiefe am Geräteanschluss."
      },
      {
        type: "paragraph",
        text: "Beim Bördelanschluss bildet das aufgeweitete Schlauchende die Dichtfläche. Bei einer Konfektion mit Klemmring oder Klemmkonus müssen Ring oder Konus zum Schlauch und zur Anschlussgeometrie passen. Vergleichen Sie beide Enden der Leitung mit der Zeichnung, auch wenn die Gewinde gleich sind."
      },
      {
        type: "figure",
        src: "/images/products/tubing-assemblies/flanged-tubing/ptfe/foreach-ptfe-flanged-tubing-assembly-angled.webp",
        alt: "PTFE-Schlauch mit Bördelende und Gewindefitting von FOREACH",
        width: 1500,
        height: 1500,
        caption: "Bördelanschluss für einen flachen Dichtsitz. Prüfen Sie die Stirnfläche und die Lage der Dichtung.",
        captionHref: "/de/products/tubing-assemblies/flanged-tubing/details/ptfe/"
      },
      {
        type: "links",
        ordered: true,
        items: [
          {
            label: "PTFE-Leitung mit Klemmring",
            href: "/de/products/tubing-assemblies/retaining-ring-kits/details/ptfe/"
          },
          {
            label: "PTFE-Leitung mit Klemmkonus",
            href: "/de/products/tubing-assemblies/ferrule-kits/details/ptfe/"
          },
          {
            label: "Fittings für starre Leitungen auswählen",
            href: "/de/resources/technical-articles/hard-tube-fittings-selection-guide/"
          }
        ]
      },
      {
        type: "paragraph",
        text: "PTFE kann unter anhaltender Druckbelastung kriechen. Dadurch verändert sich die Dichtpressung mit der Zeit. Halten Sie beim Ablängen, Einsetzen und Anziehen die Montagevorgaben ein. Zu starkes Anziehen kann den Querschnitt verengen. Ziehen Sie eine Verbindung nur nach, wenn die Montageanleitung dies vorsieht."
      }
    ]
  },
  {
    id: "properties-limits",
    title: "Welche Eigenschaften von PTFE sind für Reagenzienleitungen wichtig?",
    tocLabel: "Eigenschaften",
    blocks: [
      {
        type: "paragraph",
        text: "PTFE ist gegen viele Säuren, Laugen und organische Lösungsmittel beständig. Prüfen Sie die Verträglichkeit jedes medienberührten Teils mit dem Reagenz und der Reinigungslösung. Berücksichtigen Sie dabei die Konzentration, die Temperatur und die Kontaktdauer, auch während längerer Stillstandszeiten."
      },
      {
        type: "paragraph",
        text: "Die geringe Oberflächenenergie von PTFE kann das Spülen erleichtern. Bei der Spurenanalytik können dennoch Rückstände oder Stoffe, die aus dem Schlauch in die Probe übergehen, das Signal verändern. Vergleichen Sie daher den Blindwert vor dem Kontakt, nach einer definierten Standzeit und nach dem Spülen."
      },
      {
        type: "links",
        ordered: true,
        items: [
          {
            label: "Verträglichkeit von Werkstoffen und Medien vorab prüfen",
            href: "/de/resources/material-compatibility/"
          }
        ]
      }
    ]
  },
  {
    id: "instrument-applications",
    title: "Wo eignen sich PTFE-Schläuche im Analysegerät?",
    tocLabel: "Einsatz im Gerät",
    blocks: [
      {
        type: "table",
        headers: ["Leitungsabschnitt", "Worauf kommt es bei der Auswahl an?"],
        rows: [
          ["Reagenzflasche bis Pumpe", "Halten Sie die Saugleitung kurz. Prüfen Sie beim niedrigsten vorgesehenen Füllstand, ob die Pumpe gleichmäßig ansaugt und die Anschlüsse dicht bleiben."],
          ["Dosierventil bis Probennadel", "Begrenzen Sie das Volumen zwischen Ventil und Nadel. Messen Sie die Zeit bis zum Medienwechsel und prüfen Sie die Verschleppung mit Ihrer Methode."],
          ["Spülleitung", "Berechnen Sie den Druckverlust beim höchsten vorgesehenen Spülstrom. Beziehen Sie Engstellen in Ventilen und Fittings in die Messung ein."],
          ["Abfallleitung", "Berücksichtigen Sie Gemische aus Reagenzien und Reinigungsflüssigkeiten. Prüfen Sie Rückstau und mögliche Ablagerungen an Übergängen."]
        ]
      },
      {
        type: "notice",
        label: "Schlauchpumpen",
        text: "Für den Abschnitt, den die Rollen einer Schlauchpumpe wiederholt zusammendrücken, benötigen Sie einen dafür ausgelegten Pumpenschlauch. PTFE als Zu- oder Ablaufleitung ist getrennt zu beurteilen."
      }
    ]
  },
  {
    id: "ptfe-vs-peek",
    title: "Wann kommen PEEK, FEP oder PFA anstelle von PTFE infrage?",
    tocLabel: "Werkstoffvergleich",
    blocks: [
      {
        type: "paragraph",
        text: "Für eine Reagenzienleitung mit häufigem Medienwechsel sind die chemische Beständigkeit und ein kleines Innenvolumen oft ausschlaggebend. Im Hochdruckteil einer HPLC-Anlage steht dagegen die Druckfreigabe der gesamten Verbindung im Vordergrund. Für die optische Kontrolle zählt, wie gut sich kleine Gasblasen unter der tatsächlichen Beleuchtung erkennen lassen."
      },
      {
        type: "links",
        ordered: true,
        items: [
          {
            label: "PEEK-Kapillaren für HPLC-Anwendungen",
            href: "/de/products/tubing/peek-tubing/details/"
          },
          {
            label: "Transparente FEP-Schläuche zur Sichtkontrolle",
            href: "/de/products/tubing/fep-tubing/details/"
          },
          {
            label: "PFA-Schläuche für Reagenzienleitungen",
            href: "/de/products/tubing/pfa-tubing/details/"
          }
        ]
      },
      {
        type: "paragraph",
        text: "Vergleichen Sie die Werkstoffe möglichst bei gleicher Länge und gleichem Innendurchmesser. Andernfalls kann schon die geänderte Geometrie einen Unterschied im Durchfluss erklären. Prüfen Sie auch bei einem Werkstoffwechsel die Dichtheit mit den vorgesehenen Fittings."
      }
    ]
  },
  {
    id: "gas-cleanliness",
    title: "Woher kommen Gasblasen in einer PTFE-Leitung?",
    tocLabel: "Gasblasen und Reinheit",
    blocks: [
      {
        type: "paragraph",
        text: "Beobachten Sie zunächst, wo und wann die ersten Gasblasen auftreten. Verändern Sie jeweils nur eine Bedingung, damit sich der Einfluss von Anschluss, Temperatur und Verweilzeit unterscheiden lässt."
      },
      {
        type: "table",
        headers: ["Beobachtung", "Nächster Prüfschritt"],
        rows: [
          ["Blasen direkt hinter dem Fitting", "Prüfen Sie die Saugseite auf Lufteintritt. Vergleichen Sie das Blasenbild vor und nach einer fachgerechten Neumontage."],
          ["Blasen bei Erwärmung oder stärkerem Unterdruck", "Gelöstes Gas kann aus der Flüssigkeit austreten. Halten Sie die Temperatur konstant und vergleichen Sie zwei zulässige Saugdrücke."],
          [
            "Mehr gelöstes Gas nach längerer Standzeit",
            "Gase können durch die Schlauchwand diffundieren. Vergleichen Sie gleich lange Leitungen gleicher Abmessung und messen Sie bei Bedarf den gelösten Sauerstoff."
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Sichtbare Blasen allein belegen weder eine undichte Schlauchwand noch einen bestimmten Sauerstoffgehalt. Für die Beurteilung von Rückständen eignen sich zusätzliche Blindproben nach einem Medien- oder Chargenwechsel."
      }
    ]
  },
  {
    id: "material-processing",
    title: "Wie werden PTFE-Schläuche hergestellt?",
    tocLabel: "Herstellung",
    blocks: [
      {
        type: "paragraph",
        text: "PTFE hat selbst oberhalb seines Schmelzpunkts eine sehr hohe Schmelzviskosität. Für dünne Schläuche ist die Pastenextrusion verbreitet. Dabei wird PTFE-Feinpulver mit einem Verarbeitungshilfsmittel vermischt, vorgeformt und durch ein Werkzeug zum Schlauch gepresst. Nach dem Entfernen des Hilfsmittels verbinden sich die Partikel beim Sintern."
      },
      {
        type: "paragraph",
        text: "Rohstoff und Prozessführung beeinflussen Maßhaltigkeit, Biegeverhalten und Aussehen. Aus der Bezeichnung PTFE allein lassen sich deshalb weder die Transparenz noch die Eignung für ein bestimmtes Verfahren zur Bearbeitung der Schlauchenden ableiten."
      },
      {
        type: "figure",
        src: "/images/products/tubing/ptfe-tubing/foreach-ptfe-tubing-natural-black-variants.webp",
        alt: "Naturfarbener und schwarzer PTFE-Schlauch als Rollenware",
        width: 1500,
        height: 1500,
        caption: "Naturfarbenes und schwarzes PTFE. Für lichtempfindliche Reagenzien ist die Transmission im relevanten Wellenlängenbereich maßgeblich.",
        captionHref: "/de/products/tubing/ptfe-tubing/details/"
      }
    ]
  },
  {
    id: "sample-validation",
    title: "Wie prüfen Sie ein PTFE-Schlauchmuster vor dem Serieneinsatz?",
    tocLabel: "Musterprüfung",
    blocks: [
      {
        type: "list",
        ordered: true,
        items: [
          "Gleichen Sie Modell, Artikelnummer, Farbe und Charge mit der Bestellung ab. Messen Sie Innen- und Außendurchmesser sowie die Länge. Prüfen Sie Schnittkanten und Biegestellen auf Beschädigungen.",
          "Lagern Sie Muster für die vorgesehene Kontaktdauer in Reagenz und Reinigungslösung. Dokumentieren Sie Konzentration und Temperatur sowie Änderungen von Masse, Maßen und Blindwert.",
          "Montieren Sie die Leitung im Gerät. Prüfen Sie die Dichtheit auf der Druck- und Saugseite innerhalb der bestätigten Betriebsgrenzen. Messen Sie bei Sollvolumenstrom den Druckverlust und die Zeit für den Medienwechsel.",
          "Wiederholen Sie die Prüfung nach dem geplanten Dauerlauf, nach Temperaturwechseln und nach der Wartung. Vergleichen Sie Dichtheit, Halt der Verbindung und Dosiermenge mit den vorab vereinbarten Grenzwerten."
        ]
      }
    ]
  },
  {
    id: "material-sources",
    title: "Weitere Leitungen für Analysegeräte im Vergleich",
    tocLabel: "Weiterführende Artikel",
    blocks: [
      {
        type: "links",
        ordered: true,
        items: [
          {
            label: "FEP-Schläuche für die Sichtkontrolle und Bördelanschlüsse",
            href: "/de/resources/technical-articles/what-is-fep-tubing/"
          },
          {
            label: "PFA-Schläuche für Reagenzien und hohe Reinheitsanforderungen",
            href: "/de/resources/technical-articles/what-is-pfa-tubing/"
          },
          {
            label: "PVC-Schläuche nach Härte und Verlegeweg auswählen",
            href: "/de/resources/technical-articles/what-is-pvc-tubing/"
          }
        ]
      }
    ]
  }
];

export const germanPtfeCopy: DiaphragmPumpEngineeringArticleCopy = {
  sections,
  metadata: {
    title: "Was ist ein PTFE-Schlauch? Eigenschaften, Grenzen und Auswahl für die Gerätefluidik",
    seoTitle: "PTFE-Schlauch – Maße, Temperatur und Betriebsdruck | FOREACH",
    seoDescription: "PTFE-Schläuche nach Innen- und Außendurchmesser auswählen. Vier Modelle von FOREACH, Hinweise zum Datenblatt und Rechenbeispiele für den Druckverlust.",
    coverImage: "/images/products/tubing/ptfe-tubing/foreach-ptfe-tubing-natural-coil.webp",
    coverAlt: "Naturfarbener PTFE-Schlauch von FOREACH mit sichtbarem Schlauchende"
  },
  deck: "Welche PTFE-Schläuche passen zu Ihrer Reagenzienleitung? Vergleichen Sie Maße, Wanddicken und Rollenlängen der Baureihen TH1 und TH2 und prüfen Sie die Druck- und Temperaturgrenzen der Schlauchleitung.",
  leadBlocks: [
    {
      type: "paragraph",
      text: "Ein PTFE-Schlauch besteht aus Polytetrafluorethylen, einem Fluorkunststoff, der gegen viele Chemikalien beständig ist. In Analysegeräten führt er zum Beispiel Reagenzien vom Vorratsbehälter zur Dosierpumpe."
    },
    {
      type: "paragraph",
      text: "Bei gleichem Außendurchmesser von 1,6 mm fasst ein Meter Schlauch mit 0,5 mm Innendurchmesser rund 0,20 ml, mit 0,8 mm rund 0,50 ml. Der größere Querschnitt verringert den Druckverlust bei gleichem Volumenstrom. Beim Reagenzwechsel müssen Sie dafür mehr Flüssigkeit verdrängen."
    }
  ],
  faqTitle: "Häufige Fragen zur Auswahl von PTFE-Schläuchen",
  faqTocLabel: "Häufige Fragen",
  faqItems: [
    {
      question: "1. Wie lässt sich der Lichtschutz eines schwarzen PTFE-Schlauchs prüfen?",
      answer: "Ermitteln Sie, auf welche Wellenlängen das Reagenz empfindlich reagiert. Vergleichen Sie die Transmission bei der vorgesehenen Wanddicke oder prüfen Sie die Stabilität des Reagenzes unter der tatsächlichen Beleuchtung und über die geplante Verweilzeit. Beziehen Sie Fittings und Übergänge ein, an denen Licht eintreten kann."
    },
    {
      question: "2. Welche Angaben gehören in die Zeichnung einer konfektionierten PTFE-Leitung?",
      answer: "Tragen Sie Innen- und Außendurchmesser, Länge mit Bezugspunkten und Toleranzen ein. Geben Sie für Ende A und Ende B jeweils Fitting, Gewinde, Dichtsitz und Bearbeitung des Schlauchendes an. Ergänzen Sie bei engem Bauraum die Biegeradien und Befestigungspunkte. Legen Sie fest, ob die Länge zwischen den Dichtflächen oder zwischen den Schlauchenden gemessen wird."
    }
  ],
  cta: {
    title: "Welche PTFE-Leitung passt zu Ihrem Gerät?",
    description: "Senden Sie uns die Einbauzeichnung sowie Angaben zu Medium, Konzentration, Volumenstrom, Temperatur und Druckbereich. Damit können wir Schlauchmaße und Anschlüsse für Ihren Einsatz prüfen.",
    contactLabel: "Technische Beratung anfragen",
    productsLabel: "PTFE-Modelle ansehen",
    productsHref: "https://www.foreachtek.com/de/products/tubing/ptfe-tubing/details/"
  }
};

export const germanPtfeNavigation = sections.map(({ id, tocLabel, title }) => ({
  id,
  label: tocLabel ?? title,
}));
