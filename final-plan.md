# Phase 10 · Bedingungen vor dem ersten Lauf

Ich vergleiche mit [Phase 09](https://github.com/werzingerma/wiki-search/tree/a14679399d091b5d96b7a030923a729b9dffc5d4). Die 210 bekannten Fragen bleiben in ihren vier Gruppen. Die neue Gruppe besteht aus extern formulierten Suchbegriffen. Ich habe dafür [Fachthemen und Zielartikel](data/final-topics.tsv) aus den Kapiteln zu ML, neuronalen Netzen, Tests und Messungen ausgewählt. Zwölf Hardwarethemen haben keinen eigenen passenden Artikel.

Die deutschen und englischen Hauptbezeichnungen kommen aus [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) unter CC0. Zu jedem Eintrag speichere ich Kennung und Revision im [Auszug](data/wikidata.json). Ich übernehme die Namen automatisch ohne redaktionelle Änderungen. Deutsch hat Vorrang bei Duplikaten. Für den Abgleich mit den bisherigen Fragen ignoriere ich Großschreibung, Leerzeichen und Satzzeichen und normalisiere mit NFKC. Die einzelnen Schreibweisen sind extern, die Themenauswahl und Bewertungen stammen von mir. Zwei Sprachen für denselben Begriff sind keine unabhängigen Beobachtungen. Die Probe enthält weder echte Suchprotokolle noch längere Fragen.

## Was zur Wahl steht

Für die Vollsuche mit Modell vergleiche ich die bisherige Suche mit dem Wörterbuch, der Kombination aus Wörterbuch, kurzen Abschnitten und RRF sowie der Schwelle 0,350 aus Phase 09. Zusätzlich teste ich eine vorsichtige Variante. Ausschließlich bei leerer Ergebnisliste darf ein vollständiger Wörterbucheintrag eine zweite Wortsuche auslösen. Keine Ersetzung mitten im Satz. Für beide Wörterbuchvarianten prüfe ich außerdem die Startseite mit drei Plätzen und beide Ansichten ohne Modell.

## Wann ich eine Änderung übernehme

- Kein vorher richtiger erster Treffer darf verloren gehen. Keine vorher beantwortete Frage darf ihren letzten passenden Treffer unter den ersten drei bzw. fünf verlieren.
- Keine neue gefüllte Liste für eine Frage ohne Antwort. Keine zusätzlichen Modellanfragen. Bei der Variante ohne Modell bleibt das Modell aus.
- Mindestens ein zusätzlicher passender erster Treffer außerhalb der gezielt formulierten 30 Fragen aus Phase 09 in der Vollsuche mit und ohne Modell.
- Für einen breiten Einsatz muss auch die externe Probe einen zusätzlichen richtigen ersten Treffer in der Vollsuche mit Modell zeigen. Wenn sie keinen Gewinn belegt, kommt höchstens die eng begrenzte Ergänzung leerer Listen infrage. Sie muss alle anderen Grenzen einhalten und alle bestehenden Listen unverändert lassen. Ich zeige die abweichende Schreibweise in der Oberfläche an.
- Die Kombination mit RRF und die niedrigere Schwelle sind Vergleichsläufe. Beide haben bereits in Phase 09 Fehlalarme hinzugefügt. Ich passe die Varianten und die Bewertungen nach diesem Lauf nicht an.

Der automatische Test soll bei einer Verletzung mit Fragen-ID fehlschlagen. Die gemessenen Ranglisten der gewählten Variante bleiben als Referenz für spätere Änderungen erhalten.
