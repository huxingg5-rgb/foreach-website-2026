import type { Dpl60GuideCopy } from "./dpl60-liquid-diaphragm-pump.types";

export const dpl60ArticleDeCopy: Dpl60GuideCopy = {
  metadata: {
    title: "Miniatur-Membranpumpen für Flüssigkeiten auswählen – warum die DPL60 unter Last weniger als 600 mL/min fördert",
    seoTitle: "DPL60 auswählen – Förderstrom bei freiem Auslauf und unter Last",
    seoDescription: "Die DPL60 fördert bei freiem Auslauf 600 mL/min. Der Nenndruck beträgt 100 kPa. So prüfen Sie Förderstrom und Reserve bei 40 kPa und wählen Saughöhe, Werkstoffe und Motor passend aus."
  },
  coverAlt: "FOREACH DPL60 Miniatur-Membranpumpen für Flüssigkeiten mit Bürstenmotor und bürstenlosem Motor, 600 mL/min bei freiem Auslauf",
  introduction: "Eine Spülstation soll in 10 Sekunden 100 mL Reinigungsflüssigkeit abgeben. Dafür braucht sie im Mittel 600 mL/min. Genau diesen Förderstrom gibt das Datenblatt der DPL60 für den freien Auslauf an. Reichen die 10 Sekunden auch, wenn Filter, Schlauch und Düse angeschlossen sind?",
  summary: "Die DPL60 erreicht 600 mL/min bei freiem Auslauf. Um zu prüfen, ob die Pumpe die vorgegebene Spülzeit einhält, lesen Sie den Förderstrom beim erforderlichen Druck ab und messen Sie im fertigen Kreislauf das Volumen je Spülzyklus. Der Nenndruck von 100 kPa und der Förderstrom bei freiem Auslauf gelten für unterschiedliche Betriebsbedingungen.",
  sections: [
    {
      anchor: "section-1",
      title: "Wann kommt eine Miniatur-Membranpumpe für Flüssigkeiten mit 600 mL/min infrage?",
      tocLabel: "Einsatzbereiche der DPL60",
      blocks: [
        {
          type: "paragraph",
          text: "Die FOREACH DPL60 kommt für Reinigungsaufgaben, das Spülen von Leitungen, das Umwälzen und Fördern größerer Flüssigkeitsmengen sowie das Abpumpen von Abfallflüssigkeiten infrage. Entscheidend ist zunächst, wie viel Flüssigkeit sich in der verfügbaren Zeit austauschen lässt. Muss auch die einzelne Dosis genau stimmen, prüfen Sie das Dosiervolumen und die Wiederholgenauigkeit gesondert."
        },
        {
          type: "paragraph",
          text: "Als Fördermedium ist gereinigtes Wasser mit einer Temperatur von +5 °C bis +80 °C angegeben. Die DPL60 ist für 12 V oder 24 V Gleichspannung mit Bürstenmotor oder bürstenlosem Motor erhältlich. Für die medienberührten Teile stehen die beiden Standardkombinationen EP/PS und FF/PS zur Wahl."
        },
        {
          type: "links",
          items: [
            {
              prefix: "Benötigt Ihr Kreislauf nur etwa 300 mL/min, können Sie anhand der ",
              label: "Auswahlhilfe für die Membran-Flüssigkeitspumpe DPL30",
              href: "/resources/technical-articles/dpl30-liquid-diaphragm-pump-selection-guide/",
              suffix: " beide Pumpen unter gleichen Bedingungen vergleichen."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-2",
      previousAnchor: "section-4",
      title: "Was sagen Förderstrom bei freiem Auslauf, Nenndruck und Saughöhe der DPL60 aus?",
      tocLabel: "Drei wichtige Kenndaten",
      blocks: [
        {
          type: "table",
          headers: [
            "Kenndaten der DPL60",
            "Definition",
            "Aussage",
            "Was ist zu prüfen?"
          ],
          rows: [
            [
              "Förderstrom bei freiem Auslauf von 600 mL/min",
              "Förderstrom bei einer Druckdifferenz von nahezu null zwischen Ein- und Auslass",
              "Fördervermögen bei geringem Strömungswiderstand",
              "Förderstrom im angeschlossenen Kreislauf beim erforderlichen Druck"
            ],
            [
              "Nenndruck von 100 kPa",
              "Im Datenblatt angegebener Nennbetriebsdruck",
              "Druckstufe der Pumpe",
              "Förderstrom bei diesem Druck aus der Kennlinie ablesen"
            ],
            [
              "Saughöhe von 3 mH₂O",
              "Senkrechter Höhenunterschied, den die Pumpe unter den angegebenen Bedingungen überwinden kann",
              "Fähigkeit, beim Anlaufen Flüssigkeit anzusaugen",
              "Saugt die Pumpe beim niedrigsten Füllstand mit der vorgesehenen Schlauchlänge und dem gewählten Innendurchmesser erneut an?"
            ]
          ]
        },
        {
          type: "paragraph",
          text: "Betrachten Sie die drei Kenndaten getrennt. Auch wenn die Pumpe die Flüssigkeit ansaugen kann, müssen Sie prüfen, ob nach dem Durchströmen des gesamten Kreislaufs rechtzeitig genügend Reinigungsflüssigkeit am Auslass ankommt."
        }
      ]
    },
    {
      anchor: "section-3",
      title: "Warum fördert die DPL60 im Spülkreislauf weniger als 600 mL/min?",
      tocLabel: "Förderstrom und Betriebspunkt",
      blocks: [
        {
          type: "paragraph",
          text: "Schläuche, Ventile, Verschraubungen, Filter und Düsen setzen der Strömung einen Widerstand entgegen. Mit steigendem Durchfluss nimmt der Druckverlust an diesen Bauteilen meist zu. Der Förderstrom der DPL60 sinkt, wenn der Überdruck am Auslass oder der Unterdruck am Einlass zunimmt. Am Betriebspunkt fördert die Pumpe genau den Volumenstrom, der bei diesem Druck durch den Kreislauf fließt."
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/dpl60-liquid-diaphragm-pump/dpl60-operating-point-de.svg",
          width: 840,
          height: 554,
          alt: "Förderstrom der DPL60 in Abhängigkeit vom Druck. Bei einer Druckdifferenz nahe null beträgt der Förderstrom 600 mL/min. Die Pumpenkennlinie schneidet die beispielhafte Anlagenkennlinie bei 40 kPa Ausgangsdruck und etwa 480 mL/min.",
          caption: "Die durchgezogene Linie zeigt die Kennlinie der DPL60, die gestrichelte die Anlagenkennlinie eines angenommenen Spülkreislaufs. Ihr Schnittpunkt markiert den Betriebspunkt im Beispiel. Der tatsächliche Betriebspunkt hängt von der Flüssigkeit, der Leitungsführung und dem Füllstand ab."
        },
        {
          type: "paragraph",
          text: "Ein Spülkreislauf besteht zum Beispiel aus einem Filter, einem 1,2 m langen Schlauch mit 3,2 mm Innendurchmesser und einer Düse. Am Pumpeneinlass herrscht annähernd Atmosphärendruck, am Auslass ein konstanter Überdruck von 40 kPa. Aus der Kennlinie im Datenblatt lassen sich etwa 480 mL/min ablesen, rund ein Fünftel weniger als bei freiem Auslauf."
        },
        {
          type: "notice",
          label: "Wie viel Wasser kommt in 10 Sekunden am Auslass an?",
          text: "Bei konstant 480 mL/min fördert die Pumpe in 10 Sekunden etwa 80 mL. Für 100 mL benötigt sie rund 12,5 Sekunden. Hinzu kommen die Zeiten für Anlauf und Entlüftung. Muss der Zyklus nach 10 Sekunden abgeschlossen sein, senken Sie die Druckverluste oder wählen Sie eine Pumpe, die beim erforderlichen Druck mehr fördert."
        },
        {
          type: "links",
          items: [
            {
              prefix: "Vergleichen Sie den Wert mit der ",
              label: "Förderstrom-Druck-Kennlinie auf Seite 5 des englischen DPL60-Datenblatts",
              href: "/downloads/resources/datasheets/en/Pumps/PS-150B-2607-00001_A00_en_DPL60%20Diaphragm%20Pump%20Specification%20Sheet.pdf#page=5",
              suffix: ". Die Kennlinie liefert Näherungswerte. Für die Abnahme zählen die Messwerte.",
              hrefLang: "en"
            }
          ]
        }
      ]
    },
    {
      anchor: "section-5",
      title: "Wie lesen Sie die Kennlinie der DPL60 ab und planen eine Förderstromreserve ein?",
      tocLabel: "Kennlinie ablesen",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Berechnen Sie aus dem Volumen je Zyklus und der verfügbaren Zeit den erforderlichen Förderstrom. Addieren Sie bei diesem Förderstrom die Druckverluste an Filter, Schlauch, Verschraubungen, Ventilen und Düse. Berücksichtigen Sie den Höhenunterschied und den am Leitungsende benötigten Druck. Steht ein Prototyp zur Verfügung, messen Sie den Druck an beiden Pumpenanschlüssen.",
            "Auf der waagerechten Achse steht links der Unterdruck am Einlass und rechts der Überdruck am Auslass. Die senkrechte Achse zeigt den Förderstrom. Liegt am Einlass nahezu Atmosphärendruck an, gehen Sie vom Ausgangsdruck senkrecht nach oben bis zur Pumpenkennlinie und lesen Sie links den Förderstrom ab. Bei deutlichem Unterdruck auf der Saugseite lässt sich der Betriebspunkt aus dem Düsendruck allein nicht bestimmen.",
            "Vergleichen Sie den abgelesenen Förderstrom mit dem Sollwert. Bei einem Bedarf von 470 mL/min und einem abgelesenen Wert von etwa 480 mL/min bei 40 kPa bleiben nur rund 10 mL/min Reserve. Wiederholen Sie die Messung mit einem bereits benutzten Filterelement und prüfen Sie, ob der Sollwert noch erreicht wird."
          ]
        },
        {
          type: "subheading",
          title: "Wann kann die Förderstromreserve aufgebraucht sein?"
        },
        {
          type: "list",
          items: [
            "Das Filterelement setzt sich allmählich zu. Dadurch steigt der Druckverlust am Filter.",
            "Die Flüssigkeit ist zähflüssiger als Wasser, enthält Partikel oder neigt zu Ablagerungen.",
            "Der Füllstand im Vorratsbehälter sinkt und die Pumpe muss eine größere Saughöhe überwinden.",
            "Werden parallele Zweige geöffnet oder geschlossen oder ändert sich ihr Strömungswiderstand, verteilt sich der Volumenstrom anders auf die Düsen.",
            "Lange, enge Schläuche mit vielen Bögen, Verschraubungen und Ventilen erhöhen den Strömungswiderstand."
          ]
        },
        {
          type: "paragraph",
          text: "Die nötige Reserve hängt vom Einsatz und den Auslegungsvorgaben ab. Fordert ein Projekt beispielsweise 20 % bis 30 % Reserve bei einem Sollwert von 470 mL/min, muss die Pumpe beim erforderlichen Druck 564 bis 611 mL/min liefern können. Die Prozentsätze dienen nur als Rechenbeispiel. Rechnen Sie mit dem niedrigsten Füllstand und dem maximal zulässigen Druckverlust am Filter nach. Testen Sie anschließend die eingebaute Pumpe."
        }
      ]
    },
    {
      anchor: "self-priming",
      title: "Wie prüfen Sie die angegebene Saughöhe der DPL60 von 3 mH₂O?",
      tocLabel: "Ansaugen und Wiederanlauf",
      blocks: [
        {
          type: "paragraph",
          text: "Die Saughöhe gibt an, wie weit der Flüssigkeitsspiegel unter den angegebenen Bedingungen unterhalb der Pumpe liegen darf. Der Wert von 3 mH₂O bezieht sich auf die Höhe einer Wassersäule. Messen Sie den senkrechten Abstand vom niedrigsten Flüssigkeitsspiegel bis zum Pumpeneinlass und erfassen Sie die Gesamtlänge der Saugleitung getrennt."
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Senken Sie den Füllstand im Vorratsbehälter auf den niedrigsten zulässigen Wert. Notieren Sie den Höhenunterschied zwischen Flüssigkeitsspiegel und Pumpeneinlass.",
            "Messen Sie Länge und Innendurchmesser der Saugleitung. Mit zunehmender Länge und abnehmendem Innendurchmesser steigt in der Regel der Strömungswiderstand.",
            "Prüfen Sie den Sitz der Schläuche an den Verbindungsstücken und Schlauchtüllen. Schon eine kleine Undichtigkeit kann dazu führen, dass die Pumpe Luft zieht und keinen ausreichenden Unterdruck aufbaut.",
            "Prüfen Sie die relevanten Startbedingungen getrennt. Messen Sie die Zeit bis zum gleichmäßigen Förderstrom beim ersten Ansaugen mit trockener Pumpe, beim Start mit gefüllter Leitung und beim Wiederanlauf nach längerem Stillstand mit leergelaufener Leitung.",
            "Wiederholen Sie den Versuch mit dem vorgesehenen Medium. Gelöste oder mitgeführte Gase, die Flüchtigkeit der Flüssigkeit und Blasenbildung können das Ansaugverhalten gegenüber gereinigtem Wasser verändern."
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "Läuft die Pumpe nach dem Befüllen, saugt aber nach dem Abschalten nicht wieder an, prüfen Sie die Saugseite Schritt für Schritt anhand der ",
              label: "Anleitung zum Ansaugen mit Miniatur-Membranpumpen für Flüssigkeiten",
              href: "/resources/technical-articles/self-priming-miniature-liquid-diaphragm-pump-selection/",
              suffix: "."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-6",
      title: "Welche medienberührten Werkstoffe eignen sich für die DPL60? EPDM, PTFE und FFKM",
      tocLabel: "Medienberührte Werkstoffe",
      blocks: [
        {
          type: "paragraph",
          text: "Pumpenkopf, Membran und Ventilplatten kommen mit der Flüssigkeit in Kontakt. Beide Standardausführungen haben einen Pumpenkopf aus PPS. Die Werkstoffe von Membran und Ventilplatten hängen vom Modell ab. Die Bestelltabelle auf Seite 6 des Datenblatts zeigt die Zuordnung."
        },
        {
          type: "table",
          headers: [
            "Werkstoffcode",
            "Membran, Ventilplatten und Pumpenkopf",
            "Auswahlkriterien"
          ],
          rows: [
            [
              "EP/PS",
              "Membran aus EPDM, Ventilplatten aus EPDM, Pumpenkopf aus PPS",
              "Prüfen Sie diese Kombination zuerst für gereinigtes Wasser. Auch bei anderen gängigen Flüssigkeiten ist die Verträglichkeit zu prüfen."
            ],
            [
              "FF/PS",
              "Membran aus PTFE, Ventilplatten aus FFKM, Pumpenkopf aus PPS",
              "Diese Kombination kommt bei höheren Anforderungen an die chemische Beständigkeit infrage. Prüfen Sie jedes medienberührte Bauteil."
            ]
          ]
        },
        {
          type: "subheading",
          title: "Welche Angaben benötigen Sie zur Beurteilung eines Reagenzes oder einer Reinigungsflüssigkeit?"
        },
        {
          type: "links",
          items: [
            {
              prefix: "Erfassen Sie Bezeichnung, Zusammensetzung, Konzentration, Einsatztemperatur, Viskosität, Partikelgehalt und Dauer des ununterbrochenen Kontakts. Ergänzen Sie Reinigungsmittel, Reinigungstemperatur und Reinigungshäufigkeit. Zur Vorauswahl hilft die ",
              label: "Prüfung der Werkstoffverträglichkeit",
              href: "/resources/material-compatibility/",
              suffix: ". Langes Eintauchen, erhöhte Temperaturen und Konzentrationsänderungen können die Beständigkeit beeinflussen. Testen Sie den gesamten Kreislauf einschließlich Schläuchen, Verbindungsstücken und Dichtungen mit der vorgesehenen Flüssigkeit."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-7",
      title: "Welche DPL60 passt besser – mit Bürstenmotor oder mit bürstenlosem Motor?",
      tocLabel: "Motorvarianten",
      blocks: [
        {
          type: "paragraph",
          text: "Ermitteln Sie zunächst die tägliche Laufzeit und die Anzahl der Ein- und Ausschaltvorgänge. Prüfen Sie, ob die Steuerung eine Drehzahlvorgabe oder eine Drehzahlrückmeldung benötigt. Vergleichen Sie die Lebensdauer beider Varianten unter gleichen Bedingungen."
        },
        {
          type: "table",
          headers: [
            "Merkmal",
            "Mit Bürstenmotor",
            "Mit bürstenlosem Motor"
          ],
          rows: [
            [
              "Angegebene Lebensdauer",
              "3.000 h",
              "10.000 h"
            ],
            [
              "Prüfbedingungen",
              "Dauerbetrieb bei Nennspannung",
              "Dauerbetrieb bei Nennspannung"
            ],
            [
              "Typischer Einsatz",
              "Kostensensible Geräte mit kurzen Laufzeiten und einfacher Ein/Aus-Steuerung",
              "Geräte mit langen Laufzeiten, hohen Anforderungen an die Lebensdauer oder einer Regelung mit Rückmeldung"
            ],
            [
              "Steuerung und Rückmeldung",
              "Spannungsversorgung und Ein-/Ausschalten",
              "Je nach Ausführung Drehzahlvorgabe über PWM, Drehrichtung über DIR und Drehzahlrückmeldung über FG"
            ],
            [
              "Gewicht",
              "Ca. 170 g",
              "Ca. 195 g"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "Wenn Sie die Drehzahl vorgeben oder auslesen möchten, prüfen Sie die Signalbelegung der gewählten Anschlussvariante. Einzelheiten finden Sie im ",
              label: "Vergleich bürstenloser Membranpumpen mit 2 und 5 Anschlussleitungen",
              href: "/resources/technical-articles/brushless-diaphragm-pump-2-wire-vs-5-wire/",
              suffix: "."
            }
          ]
        },
        {
          type: "paragraph",
          text: "Gegendruck, Schwankungen der Versorgungsspannung, Umgebungstemperatur, Schalthäufigkeit, Wärmeabfuhr und Zustand des Mediums beeinflussen die Lebensdauer. Prüfen Sie die Lebensdauer bei häufigem Schalten oder hohen Temperaturen mit dem tatsächlichen Betriebszyklus. Aus den Stunden im Dauerbetrieb allein lässt sich die Nutzungsdauer im Gerät in Jahren nicht ableiten."
        }
      ]
    },
    {
      anchor: "section-8",
      title: "Wie lesen Sie den DPL60-Typenschlüssel am Beispiel der DPL60-24DB-EP/PS?",
      tocLabel: "Typenschlüssel und Varianten",
      blocks: [
        {
          type: "paragraph",
          text: "Die vollständige Bezeichnung der DPL60-24DB-EP/PS lautet DPL60-24-D-2-B-C-EP/PS. Diese Ausführung hat einen Gleichstrom-Bürstenmotor für 24 V, 2 Anschlussleitungen, nach oben gerichtete Schlauchtüllen, eine EPDM-Membran, EPDM-Ventilplatten und einen PPS-Pumpenkopf. Die Kennzeichen 2 und C für die Standardoptionen entfallen im Typencode."
        },
        {
          type: "notice",
          label: "Aufbau des vollständigen Typenschlüssels",
          text: "DPL60-24-D-2-B-C-EP/PS-X"
        },
        {
          type: "table",
          headers: [
            "Feld",
            "Code",
            "Bedeutung"
          ],
          rows: [
            [
              "Baureihe",
              "DPL60",
              "Membran-Flüssigkeitspumpe für 600 mL/min"
            ],
            [
              "Versorgungsspannung",
              "24 / 12",
              "24 V DC oder 12 V DC"
            ],
            [
              "Motor",
              "D / B / C / BP",
              "D für Gleichstrom-Bürstenmotor, B für bürstenlosen Gleichstrommotor, C für Glockenankermotor und BP für bürstenlosen Gleichstrommotor mit externer PWM-Ansteuerung"
            ],
            [
              "Anschlussleitungen",
              "2 / 3 / 5",
              "2, 3 oder 5 Leitungen. Bei der Standardausführung mit 2 Leitungen entfällt der Code."
            ],
            [
              "Anschlussart",
              "B / S",
              "B für Schlauchtüllen, S für Gewindeanschlüsse"
            ],
            [
              "Anschlussrichtung",
              "3 / 6 / 9 / C",
              "3 nach rechts, 6 nach unten, 9 nach links und C nach oben. Bei der Standardausrichtung nach oben entfällt der Code."
            ],
            [
              "Medienberührte Werkstoffe",
              "EP/PS oder FF/PS",
              "Werkstoffe für Membran, Ventilplatten und Pumpenkopf in dieser Reihenfolge. Die Kombinationen stehen in der Werkstofftabelle oben."
            ],
            [
              "Sonderausführung",
              "X",
              "Kundenspezifischer Code, entfällt bei Standardausführungen"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "Bei der ",
              label: "Membran-Flüssigkeitspumpe DPL60-DB mit Bürstenmotor",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-db/",
              suffix: " steht D für den Bürstenmotor und B für die Schlauchtüllen."
            },
            {
              prefix: "Bei der ",
              label: "Membran-Flüssigkeitspumpe DPL60-BB mit bürstenlosem Motor",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-bb/",
              suffix: " steht das erste B für den bürstenlosen Motor und das zweite B für die Schlauchtüllen. Der Typenschlüssel zeigt die verfügbaren Optionen. Die Standardkombinationen finden Sie in der Bestelltabelle."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-9",
      title: "Wie wählen Sie eine Pumpe für einen Spülkreislauf mit 600 mL/min aus?",
      tocLabel: "Vom Bedarf zum Modell",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Legen Sie das Volumen je Spülung und die verfügbare Zeit fest. Die Station im Beispiel benötigt 100 mL in 10 Sekunden. Das entspricht im eingebauten Zustand einem mittleren Förderstrom von 600 mL/min.",
            "Berechnen Sie beim Sollförderstrom die Druckverluste an Filter, Schläuchen, Verbindungsstücken, Ventilen, Drosselstellen und Düsen. Berücksichtigen Sie den Höhenunterschied der Flüssigkeitsspiegel und den erforderlichen Druck am Auslass.",
            "Prüfen Sie Förderstrom und Reserve anhand der Kennlinie im Datenblatt. Liefert der Kreislauf bei 40 kPa nur rund 480 mL/min, lässt sich die vorgegebene Zykluszeit nicht einhalten. Ändern Sie den Kreislauf oder wählen Sie eine andere Pumpe.",
            "Prüfen Sie Bezeichnung, Zusammensetzung, Konzentration, Temperatur, Viskosität und Partikelgehalt der Flüssigkeit sowie die Dauer des ununterbrochenen Kontakts. Beziehen Sie die Reinigungsbedingungen in die Werkstoffprüfung ein.",
            "Erfassen Sie den niedrigsten Füllstand, Länge und Innendurchmesser der Saugleitung, die Dichtheit der Anschlüsse und die Bedingungen beim ersten Start. Prüfen Sie, ob die Pumpe nach dem Leerlaufen der Leitung im Stillstand erneut ansaugt.",
            "Erfüllt der Betriebspunkt die Anforderungen, wählen Sie Spannung, Motor und medienberührte Werkstoffe. Die DPL60-24DB-EP/PS kommt infrage, wenn das Gerät 24 V bereitstellt, ein Bürstenmotor mit einfacher Ein/Aus-Steuerung genügt und EP/PS die Verträglichkeitsprüfung mit dem Medium bestanden hat. Prüfen Sie Maßzeichnung, Anschlussrichtung, Kabelbaum und Platz für Wartungsarbeiten.",
            "Bauen Sie eine Musterpumpe in den vorgesehenen Kreislauf ein. Messen Sie Fördervolumen je Zyklus, Ansaugzeit, Geräuschpegel und Temperaturanstieg. Prüfen Sie, ob die Pumpe im Dauerbetrieb und bei wiederholtem Ein- und Ausschalten stabil arbeitet."
          ]
        }
      ]
    },
    {
      anchor: "section-10",
      title: "Wie überprüfen Sie den Spüldurchfluss nach dem Einbau?",
      tocLabel: "Prüfung nach dem Einbau",
      blocks: [
        {
          type: "paragraph",
          text: "Lassen Sie das vorgesehene Spülprogramm laufen. Starten Sie die Zeitmessung mit dem Startsignal und fangen Sie am Auslass die Flüssigkeit eines vollständigen Zyklus auf. Messen Sie mehrere Zyklen hintereinander. Wiederholen Sie den Test beim niedrigsten Füllstand, mit einem Filter kurz vor dem Wechsel und nach längerem Stillstand. Fangen Sie bei mehreren Spülnadeln die Flüssigkeit jedes Zweigs getrennt auf. Auch bei ausreichendem Gesamtvolumen kann durch einen einzelnen Zweig zu wenig fließen."
        },
        {
          type: "paragraph",
          text: "Soll die Station in 10 Sekunden 100 mL fördern, messen Sie das in diesen 10 Sekunden aufgefangene Volumen. Reicht der stationäre Förderstrom aus, fehlt aber im ersten Zyklus Flüssigkeit, messen Sie die Zeiten für Anlauf, Ansaugen und Entlüften getrennt."
        }
      ]
    },
    {
      anchor: "section-11",
      title: "Wo finden Sie Maßzeichnungen und Auswahldaten zur DPL60?",
      tocLabel: "Zeichnungen und Daten",
      blocks: [
        {
          type: "links",
          items: [
            {
              prefix: "Auf der ",
              label: "Produktseite der Membran-Flüssigkeitspumpe DPL60",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-liquid-diaphragm-pump/",
              suffix: " finden Sie alle technischen Daten, Maßzeichnungen und Downloads. Prüfen Sie die Gesamtlänge, die Befestigungsbohrungen und die Schlauchführung für die gewählte Motorvariante."
            },
            {
              prefix: "Weitere Modelle mit unterschiedlichem Förderstrom und Nenndruck finden Sie in der ",
              label: "Übersicht der Miniatur-Membranpumpen",
              href: "/products/pumps/miniature-diaphragm-pumps/",
              suffix: "."
            }
          ]
        }
      ]
    }
  ],
  models: "Alle 8 DPL60-Standardmodelle mit Artikelnummern anzeigen",
  modelHeaders: [
    "Standardmodell",
    "Artikelnummer"
  ],
  swipe: "Wischen, um die ganze Tabelle zu sehen",
  faq: {
    title: "Häufige Fragen zur Auswahl der DPL60",
    items: [
      {
        question: "Fördert die DPL60 in meiner Anlage 600 mL/min?",
        answer: "Die 600 mL/min gelten bei freiem Auslauf. Schließen Sie Filter, Ventile, Schläuche und Düse an. Prüfen Sie die Kennlinie anhand der Drücke am Pumpeneinlass und -auslass. Um den tatsächlichen Durchfluss zu ermitteln, fangen Sie am Leitungsende die Flüssigkeit eines vollständigen Zyklus auf."
      },
      {
        question: "Fördert die DPL60 bei 100 kPa noch 600 mL/min?",
        answer: "Rechnen Sie bei diesem Druck nicht mit 600 mL/min. Der Nenndruck beträgt 100 kPa. Auf der Überdruckseite der Kennlinie lassen sich bei 100 kPa etwa 420 mL/min ablesen. Messen Sie den tatsächlichen Förderstrom in Ihrem Kreislauf."
      },
      {
        question: "Saugt die Pumpe bei einer Saughöhe von 3 mH₂O immer aus 3 m Tiefe an?",
        answer: "Die Angabe von 3 mH₂O gilt unter den festgelegten Bedingungen. Lange, enge Saugleitungen, Lufteintritt an den Anschlüssen und ein Zurücklaufen der Flüssigkeit können das Ansaugen verzögern oder verhindern. Prüfen Sie das erstmalige Ansaugen und den Wiederanlauf getrennt beim niedrigsten Füllstand."
      },
      {
        question: "Was prüfe ich zuerst, wenn der Spüldurchfluss allmählich abnimmt?",
        answer: "Prüfen Sie die Belüftung des Vorratsbehälters und kontrollieren Sie, ob an den saugseitigen Anschlüssen Luft eintritt. Messen Sie dann den Druckverlust am Filter. Ist der Gesamtdurchfluss normal, geben aber einzelne Spülnadeln zu wenig Flüssigkeit ab, prüfen Sie in jedem Zweig die Schlauchlänge und achten Sie auf Knicke und verstopfte Düsen."
      },
      {
        question: "Kann die DPL60 Reagenzien oder Reinigungsflüssigkeiten fördern?",
        answer: "Als Fördermedium ist gereinigtes Wasser angegeben. Prüfen Sie vor dem Einsatz eines Reagenzes oder einer Reinigungsflüssigkeit die Beständigkeit von Pumpenkopf, Membran, Ventilplatten und allen weiteren medienberührten Teilen anhand von Zusammensetzung, Konzentration, Temperatur und Kontaktzeit. Testen Sie einen Prototyp mit der vorgesehenen Flüssigkeit. Die Membran allein zu prüfen reicht nicht aus."
      }
    ]
  }
};
