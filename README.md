# Wiki Search

Wenn ich „Overfitting“ eingebe, finde ich [meine Notiz](https://werzingerma.github.io/#n34) sofort. Bei „Mein Modell lernt auswendig“ bleibt die Liste in der bisherigen Suche leer. Lösche ich das erste Wort, taucht die Notiz wieder auf. An diesem kleinen Unterschied hat der Versuch angefangen.

In **Phase 01** habe ich die Suche meines [Entwickler-Wikis](https://werzingerma.github.io/#suche) nachgebaut. In **Phase 02** probiere ich aus, wie weit ich mit einer klassischen Wortsuche komme. Bei 72 von 87 beantwortbaren Entwicklungsanfragen steht jetzt ein passender Abschnitt ganz oben. Vorher waren es 34. Die neue Suche läuft hier im Repository. Im Portfolio ist noch die ursprüngliche Version eingebaut.

[Vergleich aller fünf Schritte](results/keyword.md) · [Ranglisten als JSON](results/keyword.json) · [Ursprüngliche Messung](results/baseline.md) · [Entwicklungsfragen](data/dev.tsv)

## Selbst ausprobieren

Ich verwende Node.js 22.15.0 und npm. Alle Dokumente und Suchfragen liegen im Repository. Nach der Installation funktioniert die Messung offline.

```sh
git clone https://github.com/werzingerma/wiki-search.git
cd wiki-search
npm ci
npm run query -- "Overfitting"
npm run query -- "Mein Modell lernt auswendig"
npm run query -- --compare "Lernarte"
npm test
npm run check
```

`npm run query` zeigt die ersten fünf Treffer der neuen Vollsuche und die bis zu drei Vorschläge für die Startseite. Mit `--compare` sehe ich auch die bisherige Suche und alle Zwischenschritte samt Suchbegriffen. Mit `npm run check` berechne ich die Ergebnisse im Speicher neu und vergleiche sie mit den gespeicherten Berichten. `npm run benchmark` schreibt die Berichte neu.

## Phase 02 · Was bringt welcher Schritt?

Jede Zeile baut auf der vorherigen auf. Die Reihenfolge spielt dabei eine Rolle. „Cosinusähnlichkeit“ findet schon die Tippfehlerkorrektur, weil sich das Wort nur in einem Buchstaben von „Kosinusähnlichkeit“ unterscheidet. Das Wörterbuch bekommt dafür später keinen zusätzlichen Punkt.

| Vollsuche | Passender erster Treffer | Leere Liste trotz Antwort | Fehlalarme |
| --- | ---: | ---: | ---: |
| Ausgangspunkt | 34/87 | 51 | 2/13 |
| Schreibweise und Stoppwörter | 38/87 | 47 | 2/13 |
| Tippfehler | 49/87 | 35 | 2/13 |
| Wortstämme | 54/87 | 28 | 2/13 |
| Synonyme | 55/87 | 27 | 2/13 |
| Neue Gewichtung und Teiltreffer | 72/87 | 6 | 1/13 |

### Was mit einer Frage passiert

Bei „Mein Modell lernt auswendig“ reicht es, „mein“ wegzulassen. Großschreibung, verschiedene Unicode-Schreibweisen und ß vereinheitliche ich vorher. Wörter wie „nicht“ und „ohne“ bleiben erhalten. Bei einer reinen Stoppwortanfrage gibt es keine Vorschläge. Eine Suche nach „C++“ soll sich weiterhin von „C#“ unterscheiden.

Bei „Lernarte“ sind zwei Buchstaben vertauscht. Ich tausche benachbarte Zeichen probeweise zurück und schaue im Wortschatz des Index nach. Nur wenn genau eine Korrektur passt, übernehme ich sie. Für unbekannte Wörter aus 5 bis 40 Buchstaben erlaubt MiniSearch sonst einen Bearbeitungsschritt. Bei „E18“ wäre ein einziger Schritt zu „E17“ schon ein ganz anderer Fehler. Kennungen mit Buchstaben und Ziffern müssen deshalb auch bei längeren Fragen exakt vorkommen.

Für deutsche Wortformen verwende ich den Stemmer aus `@orama/stemmers/german`. „Haus“ und „Häuser“ bekommen denselben Stamm. Bei englischen Begriffen muss ich etwas aufpassen. Aus „Forest“ würde der Stemmer „for“ machen. Wenn so ein Stoppwort entsteht, behalte ich die ursprüngliche Form.

Das [kleine Wörterbuch](src/german.js) verarbeitet Wortgruppen vor dem Kürzen der Endungen. „Learning Rate“ und „Lernrate“ bekommen einen gemeinsamen Suchbegriff. Beim Indexieren behalte ich zusätzlich die Einzelwörter, damit ich auch nach „Learning“ allein suchen kann. Die Stufen zeigen, wann welche Funktion dazukommt. Die Verarbeitung einer einzelnen Frage folgt dabei der Reihenfolge im Code.

### Warum „PDF bearbeiten“ kein Treffer mehr ist

Im Artikel über Agenten steht am Anfang, wie ich eine Anfrage **bearbeiten** möchte. Viel später geht es um **PDF**. Früher haben diese beiden Wörter für einen Treffer gereicht. Für zwei Suchbegriffe verlange ich jetzt, dass beide innerhalb von 60 aufbereiteten Wörtern vorkommen.

Bei längeren Anfragen lasse ich Teiltreffer zu. Mindestens 60 Prozent der unterschiedlichen Begriffe müssen passen, aufgerundet und mindestens zwei. Bei einem Teiltreffer muss diese Mindestzahl auch im selben Fenster vorkommen. Enthält ein Dokument alle drei oder mehr Begriffe, darf es auch mit größerem Abstand in der Liste bleiben.

Die [Sortierung](src/keyword.js) startet mit dem MiniSearch-Score. Der Titel behält sein bisheriges Gewicht, der Name bekommt Faktor 2, die Kurzfassung 1,5 und das Thema 0,3. Ich multipliziere den Score mit dem Quadrat des passenden Anteils. Vollständige Treffer bekommen zusätzlich Faktor 2, nahe Treffer Faktor 1,5. Die Gewichte und die Fenstergröße sind Versuchsparameter, die ich anhand der Entwicklungsfragen ausgewählt habe.

### Was noch schiefgeht

„Support Telefonnummer“ findet den Datenschutzartikel. Dort steht, dass der Support die Telefonnummer einer Kundin für eine Zusammenfassung kaum braucht. Wer die Nummer des Supports sucht, ist damit keinen Schritt weiter. Die beiden Begriffe stehen im selben Absatz. Ein kleineres Fenster allein löst das Problem kaum.

Bei „Agenten“ rutscht auf der Startseite nach der letzten Änderung der Beitrag zum Code Review vor den allgemeinen Einstieg. Bei „Warum ist mein Modell nur auf den Trainingsdaten gut?“ fehlt die Notiz zu Overfitting sogar unter den ersten fünf Treffern. Diese Fälle möchte ich beim Vergleich mit einer semantischen Suche einzeln wieder ansehen.

Die [Einzelwerte](results/keyword.md) enthalten auch die Verschlechterungen zwischen zwei Stufen. Die 50 Abschlussfragen bleiben für den späteren Vergleich reserviert. Wie gut die neuen Regeln bei bisher ungesehenen Formulierungen funktionieren, ist damit noch offen.

## Phase 01 · Ausgangspunkt

Von den 100 Entwicklungsanfragen haben 87 mindestens einen passenden Abschnitt. Bei 34 davon landet einer ganz oben. Bei 51 bekomme ich überhaupt keinen Treffer. Das ist für den nächsten Versuch wichtig. Bei einer leeren Liste kann eine bessere Sortierung alleine nichts ändern.

| Anfrage | Beobachtung |
| --- | --- |
| Random Forest | Der Entscheidungsbaum landet auf Platz eins. |
| Cosinusähnlichkeit | Die Notiz schreibt das Wort mit K. Die Suche liefert nichts. |
| Wie teste ich eine Suche ohne Sprachmodell? | Ich bekomme den Artikel über die Größe von Werkzeugantworten. Den Versuch zur Trefferqualität finde ich damit nicht. |
| PDF bearbeiten | Der Artikel über Agenten enthält beide Wörter. Eine Anleitung zum Bearbeiten einer PDF-Datei gibt es im Wiki trotzdem nicht. |

Bei **16 von 17 Fachbegriffen** ist der erste Treffer passend. Bei den **23 ausformulierten Fragen** klappt das fünfmal. Die zehn absichtlich eingebauten Tippfehler verfehlen alle ihr Ziel.

### Wie die ursprüngliche Suche arbeitet

Die [113 Dokumente](data/corpus.json) stammen aus dem Portfolio vom [Stand 00ecd08](https://github.com/werzingerma/werzingerma.github.io/tree/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering). Die 100 nummerierten Themen umfassen auch Projekte und Labore. Dazu kommen 13 eigenständige Texte. Das Wiki gruppiert viele Themen in längeren Kapiteln. Die Suche liefert weiterhin den einzelnen Abschnitt mit seiner eigenen ID.

Die [Suchfunktion](src/search.js) nutzt MiniSearch 7.2.0 mit denselben fünf Feldern wie die [Angular-Anwendung](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/src/main.ts#L10). Titel, Thema, Kurzfassung, Markdown-Text und gegebenenfalls der ursprüngliche Name werden indexiert. Wortanfänge reichen aus. Alle Suchbegriffe müssen im Dokument vorkommen. Eine Tippfehlerkorrektur ist ausgeschaltet.

| Ansicht | Titelgewicht | Ausgewertete Plätze |
| --- | ---: | ---: |
| Vollsuche | 3 | 5 |
| Startseite | 4 | 3 |

Die Vollsuche kann weitere Ergebnisse anzeigen. Ich beschränke die Messung auf die ersten fünf. Bei „Regression“ landen in beiden Ansichten die logistische und die lineare Regression auf den ersten beiden Plätzen. Auf Platz drei folgen in der Vollsuche die Hyperparameter, auf der Startseite die Golden Sets. Beim Vergleich der beiden Ansichten ändern sich also sowohl die Gewichtung als auch die Zahl der betrachteten Treffer.

## Wie die Fragen entstanden sind

Die Suchanfragen und Bewertungen sind für diesen Versuch zusammengestellt. Es sind keine Nutzungsdaten. Mehrere Formulierungen greifen Beispiele aus den Artikeln auf. Einige der Fragen waren schon bei ersten Versuchen mit der alten Suche bekannt. Die Verteilung der Kategorien ist bewusst gewählt. Die Trefferquote beschreibt damit nur diesen Fragenkatalog.

| Kategorie | Entwicklung | Abschluss |
| --- | ---: | ---: |
| Fachbegriffe | 17 | 8 |
| Ausformulierte Fragen | 23 | 12 |
| Umschreibungen | 17 | 8 |
| Tippfehler | 10 | 5 |
| Deutsche und englische Begriffe zusammen | 10 | 5 |
| Mehrdeutige Begriffe | 10 | 5 |
| Ohne Antwort im Wiki | 13 | 7 |
| **Summe** | **100** | **50** |

Die [Entwicklungsfragen](data/dev.tsv) sind zum Ausprobieren da. Der [Abschlussdatensatz](data/holdout.tsv) ist öffentlich, bleibt aber aus der Messung heraus. Die Tests prüfen dort nur Format, Verweise, Aufteilung und doppelte Anfragen. Verwandte Themen können in beiden Teilen vorkommen. Vor dem Abschlussvergleich friere ich alle Suchvarianten ein und lasse sie dann zusammen auf den 50 zurückgelegten Anfragen laufen.

## Auswertung

In den TSV-Dateien hat jede Anfrage eine feste ID, eine Kategorie und eine Liste bewerteter Abschnitte. Beispiel aus der Entwicklungsmenge.

```text
dev-003    term    Overfitting    n34:3 n44:2 n35:2
```

Drei Punkte bedeuten, dass der Abschnitt die Frage direkt beantwortet. Zwei Punkte bekommt ein hilfreicher Teil der Antwort, einen Punkt verwandtes Hintergrundwissen. Hier erklärt n34 das Problem, n44 und n35 beschreiben Gegenmaßnahmen. Ein Bindestrich steht für eine Frage ohne passende Antwort. Fehlende Bewertungen zählen als null. Gerade bei offenen Fragen kann eine passende Stelle übersehen worden sein. Das ist eine Grenze dieser ersten, noch nicht unabhängig gegengeprüften Zuordnung.

Für die folgenden Werte zähle ich ab zwei Punkten einen Treffer. Jede beantwortbare Anfrage bekommt dasselbe Gewicht. Das k steht für die betrachteten Plätze der jeweiligen Ansicht.

- **Hit@1** gibt an, wie oft der erste Treffer passt.
- **Recall@k** misst pro Anfrage den gefundenen Anteil der passenden Abschnitte. Bei drei Zielen und einem Treffer sind das ein Drittel.
- **MRR@k** bewertet die erste passende Position. Auf Platz zwei gibt es einen halben Punkt, außerhalb der ersten k Plätze null.
- **nDCG@k** berücksichtigt auch die Abstufungen inklusive Hintergrundwissen. Der Gewinn pro Position ist `(2^Punkte − 1) / log2(Rang + 1)`. Die Summe wird durch den Wert der bestmöglichen Reihenfolge geteilt.

Für die 13 Fragen ohne Antwort zähle ich getrennt, wie oft die Suche dennoch mindestens einen Treffer ausgibt. In Phase 01 waren es zwei, in Phase 02 ist es einer.

## Laufzeit auf dem eigenen Rechner

```sh
npm run profile
```

Das Skript misst für die ursprüngliche und die neue Suche je einmal den Aufbau nach dem Laden der Dokumente, die Größe der als JSON serialisierten Suchdaten in Bytes und den belegten JavaScript-Heap des Prozesses nach dem Aufbau. Für Phase 02 sind Wörterbuch der indexierten Begriffe und Wortfolgen für den Abstandsvergleich enthalten. Der Heap enthält auch die Dokumente und den übrigen Prozesszustand. Beide Varianten laufen nacheinander im selben Prozess. Aus der Differenz der Heap-Werte lässt sich der Speicherbedarf eines einzelnen Index daher nicht ableiten.

Nach fünf Aufwärmrunden laufen 30 Durchgänge mit je 100 Entwicklungsanfragen durch die Vollsuche. Für p50 und p95 nehme ich den aufgerundeten Rang der sortierten Einzelzeiten. Netzwerk, Angular und die Darstellung im Browser sind dabei außen vor. Die Zeiten hängen vom Rechner ab und entscheiden deshalb nicht darüber, ob die Tests bestanden sind.

## Gegen die Oberfläche prüfen

Für den optionalen Abgleich brauche ich zusätzlich Chrome und eine lokale Kopie des Portfolios. Ich beginne im gemeinsamen übergeordneten Ordner der beiden Repositories.

```sh
git clone https://github.com/werzingerma/werzingerma.github.io.git
cd werzingerma.github.io
git checkout --detach 00ecd085692bdfea921e9bda6e9b44dbc21974a8
cd _engineering
npm ci
npm run build
cd ../../wiki-search
npm run parity -- ../werzingerma.github.io/_engineering/preview.html
```

Der [Browsertest](scripts/parity.js) gibt die Entwicklungsfragen in beide Eingabefelder ein und vergleicht alle zurückgegebenen IDs in ihrer Reihenfolge mit **Phase 01**. Beim ersten Durchlauf stimmten alle 200 Listen überein. Die CI prüft die gespeicherten Ergebnisse beider Phasen und die Tests für Daten und Metriken ohne zweites Repository.

Um die Dokumente erneut zu exportieren, liest `node scripts/export.js ../werzingerma.github.io/_engineering/src/generated.ts` die vom Portfolio erzeugten Daten und gibt nur die Suchfelder und IDs als JSON aus. Das Skript führt die Datei nicht aus. Bei einem neuen Stand des Wikis würde ich den bisherigen Korpus als eigene Version behalten, die Ziel-IDs prüfen und alle Varianten noch einmal mit demselben Stand vergleichen.
