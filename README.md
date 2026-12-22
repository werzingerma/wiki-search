# Wiki Search

Wenn ich „Overfitting“ eingebe, finde ich [meine Notiz](https://werzingerma.github.io/#n34) sofort. Bei „Mein Modell lernt auswendig“ bleibt die Liste leer. Das Wort „mein“ reicht hier schon aus, um den Treffer zu verlieren.

Wie viel davon lässt sich mit einer besseren Wortsuche lösen? Und bei welchen Fragen lohnt es sich, ein zusätzliches Modell in den Browser zu laden? Für den Vergleich brauche ich erst einmal einen festen Ausgangspunkt. **Phase 01** bildet die bisherige Suche meines [Entwickler-Wikis](https://werzingerma.github.io/#suche) nach.

[Messbericht mit allen Anfragen](results/baseline.md) · [Einzelwerte als JSON](results/baseline.json) · [Entwicklungsfragen](data/dev.tsv)

## Selbst ausprobieren

Ich verwende Node.js 22.15.0 und npm. Alle Dokumente und Suchfragen liegen im Repository. Nach der Installation funktioniert die Messung offline.

```sh
git clone https://github.com/werzingerma/wiki-search.git
cd wiki-search
npm ci
npm run query -- "Overfitting"
npm run query -- "Mein Modell lernt auswendig"
npm test
npm run check
```

`npm run query` zeigt die ersten fünf Treffer der Vollsuche und die bis zu drei Vorschläge auf der Startseite. Mit `npm run check` berechne ich die Ergebnisse im Speicher neu und vergleiche sie mit beiden gespeicherten Berichten. `npm run benchmark` schreibt die Berichte neu.

## Was die Suche heute findet

Von den 100 Entwicklungsanfragen haben 87 mindestens einen passenden Abschnitt. Bei 34 davon landet einer ganz oben. Bei 51 bekomme ich überhaupt keinen Treffer. Das ist für den nächsten Versuch wichtig. Bei einer leeren Liste kann eine bessere Sortierung alleine nichts ändern.

| Anfrage | Beobachtung |
| --- | --- |
| Random Forest | Der Entscheidungsbaum landet auf Platz eins. |
| Cosinusähnlichkeit | Die Notiz schreibt das Wort mit K. Die Suche liefert nichts. |
| Wie teste ich eine Suche ohne Sprachmodell? | Ich bekomme den Artikel über die Größe von Werkzeugantworten. Den Versuch zur Trefferqualität finde ich damit nicht. |
| PDF bearbeiten | Der Artikel über Agenten enthält beide Wörter. Eine Anleitung zum Bearbeiten einer PDF-Datei gibt es im Wiki trotzdem nicht. |

Bei **16 von 17 Fachbegriffen** ist der erste Treffer passend. Bei den **23 ausformulierten Fragen** klappt das fünfmal. Die zehn absichtlich eingebauten Tippfehler verfehlen alle ihr Ziel. Eine erste Idee für den nächsten Versuch ist deshalb, die Schreibweise und die Rolle kurzer Wörter getrennt zu testen. Wenn die Suche dann häufiger etwas findet, will ich auch wissen, wie oft sie eine unpassende Seite vorschlägt.

## Was genau läuft hier?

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

Für die 13 Fragen ohne Antwort zähle ich getrennt, wie oft die Suche dennoch mindestens einen Treffer ausgibt. Aktuell sind es zwei. Würde ich einfach alle Wörter mit ODER verknüpfen, wäre genau diese Fehlerquote für mich besonders interessant.

## Laufzeit auf dem eigenen Rechner

```sh
npm run profile
```

Das Skript misst einmal den Aufbau des Index nach dem Laden der Dokumente, die Größe des als JSON serialisierten Index in Bytes und den belegten JavaScript-Heap des Prozesses nach dem Aufbau. Der Heap enthält auch die Dokumente und den übrigen Prozesszustand. Die Größe des Index entspricht keiner zusätzlichen Downloadgröße im aktuellen Portfolio.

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

Der [Browsertest](scripts/parity.js) gibt die Entwicklungsfragen in beide Eingabefelder ein und vergleicht alle zurückgegebenen IDs in ihrer Reihenfolge. Beim ersten Durchlauf stimmten alle 200 Listen überein. Die CI prüft die gespeicherten Ergebnisse und die Tests für Daten und Metriken ohne zweites Repository.

Um die Dokumente erneut zu exportieren, liest `node scripts/export.js ../werzingerma.github.io/_engineering/src/generated.ts` die vom Portfolio erzeugten Daten und gibt nur die Suchfelder und IDs als JSON aus. Das Skript führt die Datei nicht aus. Bei einem neuen Stand des Wikis würde ich den bisherigen Korpus als eigene Version behalten, die Ziel-IDs prüfen und alle Varianten noch einmal mit demselben Stand vergleichen.
