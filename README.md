# Wiki Search

Wenn ich „Overfitting“ eingebe, finde ich [meine Notiz](https://werzingerma.github.io/#n34) sofort. Bei „Mein Modell lernt auswendig“ bleibt die Liste in der bisherigen Suche leer. Lösche ich das erste Wort, taucht die Notiz wieder auf. An diesem kleinen Unterschied hat der Versuch angefangen.

In **Phase 01** habe ich die Suche meines [Entwickler-Wikis](https://werzingerma.github.io/#suche) nachgebaut. In **Phase 02** habe ich die Wortsuche verbessert. In **Phase 03** vergleiche ich sie mit drei lokalen Embedding-Modellen. Die Versuche laufen hier im Repository. Im Portfolio ist noch die ursprüngliche Version eingebaut.

[Semantische Suche](results/semantic.md) · [Wortsuche](results/keyword.md) · [Ursprüngliche Messung](results/baseline.md) · [Entwicklungsfragen](data/dev.tsv)

## Selbst ausprobieren

Ich verwende Node.js 22.15.0 und npm. Alle Dokumente, Entwicklungsfragen und vorberechneten Vektoren liegen im Repository. Nach der Installation funktioniert der Vergleich offline. Für eigene Fragen an ein Embedding-Modell brauche ich zusätzlich [Python und das jeweilige Modell](#eigene-fragen).

```sh
git clone https://github.com/werzingerma/wiki-search.git
cd wiki-search
npm ci
npm run query -- "Overfitting"
npm run query -- "Mein Modell lernt auswendig"
npm run query -- --compare "Lernarte"
npm run semantic -- gemma "Warum ist mein Modell nur auf den Trainingsdaten gut?"
npm run semantic -- e5 "Mein Modell lernt auswendig"
npm run semantic -- minilm "Random Forest"
npm test
npm run check
```

`npm run query` zeigt die ersten fünf Treffer der neuen Vollsuche und die bis zu drei Vorschläge für die Startseite. Mit `--compare` sehe ich auch die bisherige Suche und alle Zwischenschritte samt Suchbegriffen. Mit `npm run check` berechne ich die Ergebnisse im Speicher neu und vergleiche sie mit den gespeicherten Berichten. `npm run benchmark` schreibt die Berichte neu.

## Phase 03

### Was erkennt die Suche an der Bedeutung?

„Warum ist mein Modell nur auf den Trainingsdaten gut?“ In der Wortsuche steht ein Artikel über kleine Sprachmodelle ganz oben. Die Notiz zu Overfitting fehlt sogar unter den ersten fünf Treffern. E5, MiniLM und EmbeddingGemma finden sie alle auf Platz eins.

Ich hätte erwartet, dass „Mein Modell lernt auswendig“ mindestens genauso einfach ist. Diesmal gewinnt die Wortsuche. E5 schlägt Knowledge Distillation vor, die anderen beiden Modelle zeigen mir den Artikel über Pretraining. An diesen zwei Formulierungen lässt sich gut sehen, warum ich mir die einzelnen Treffer ansehe.

### Was mache ich, wenn die Antwort fehlt?

Bei 87 meiner 100 Entwicklungsfragen kenne ich mindestens einen passenden Abschnitt. Bei den übrigen 13 soll die Liste leer bleiben. Eine Suche nach dem ähnlichsten Text hat damit ein Problem. Selbst wenn alle Texte schlecht passen, liegt einer davon vorne.

| Verfahren | Richtiger erster Treffer ohne Filter | Mit Filter | Fehlalarme mit Filter |
| --- | ---: | ---: | ---: |
| E5 Small | 56/87 | 26/87 | 1/13 |
| MiniLM | 53/87 | 39/87 | 1/13 |
| EmbeddingGemma | 77/87 | 66/87 | 1/13 |

Die Wortsuche aus Phase 02 hat 72 richtige erste Treffer und einen Fehlalarm. Ohne Filter liefern alle drei Modelle bei jeder unbeantwortbaren Frage einen Vorschlag. Deshalb habe ich für jedes Modell den kleinsten Grenzwert in Tausendstelschritten gesucht, bei dem höchstens ein Fehlalarm übrig bleibt. Ein Treffer wird ab diesem Wert angezeigt. In diesem Versuch sind die Grenzen 0,866 für E5, 0,501 für MiniLM und 0,410 für EmbeddingGemma. Diese Werte sind Kosinusähnlichkeiten und keine Wahrscheinlichkeiten.

Für die Schwelle entscheidet hier schon der zweithöchste Wert unter den 13 Negativfällen. Ich verwende zur Auswertung dieselben Fragen, mit denen ich die Schwelle eingestellt habe. Die geringe Zahl an Fehlalarmen ist dadurch vorgegeben. Ob die Regeln bei anderen Fragen halten, ist offen. Die 50 Abschlussfragen bleiben reserviert.

Der knappe Fall ist für mich „Warum ändert sich die Antwort bei höherer Temperatur?“. EmbeddingGemma findet den richtigen [Abschnitt zum Sampling](https://werzingerma.github.io/#n52) mit 0,412. Die Frage „GitHub Rechnung als PDF herunterladen“ landet bei 0,421 im [Projekt für wissenschaftliche Berichte](https://werzingerma.github.io/#osws). Drehe ich die Schwelle hoch genug, um die falsche Anleitung zu entfernen, verliere ich vorher die richtige.

### Vom Artikel zur Rangliste

Ich übernehme die 113 Dokumente aus Phase 01 und behalte die IDs der Abschnitte. Bei langen Texten würde ein festes Tokenlimit ausgerechnet das Beispiel am Ende abschneiden. Also zerlege ich den Text in Fenster von 96 Tokens. Zwei benachbarte Fenster teilen sich 16 Tokens. Den Titel, einen gegebenenfalls abweichenden Themennamen und das jeweilige Dokumentpräfix stelle ich jedem Fenster voran. Dafür reserviere ich zusammen höchstens 24 Tokens. Jeder Tokenizer zerlegt den Text etwas anders. Für E5 und MiniLM entstehen je 472 Fenster, für EmbeddingGemma 481.

Die [lokale Berechnung](semantic/encode.py) verarbeitet jedes Fenster einzeln und ohne Auffüllung. Bei [E5](https://huggingface.co/intfloat/multilingual-e5-small) kennzeichne ich Suchanfragen mit `query: ` und Dokumente mit `passage: `. Bei [MiniLM](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2) entfällt das Präfix. Bei beiden bilde ich den Mittelwert der Tokenvektoren. Bei [EmbeddingGemma](https://huggingface.co/onnx-community/embeddinggemma-300m-ONNX) verwende ich die Vorlage für Suchanfragen und Dokumenttitel sowie den fertigen Modellausgang `sentence_embedding`.

Ich normiere alle Vektoren auf Länge eins. Dann reicht im [JavaScript-Code](src/semantic.js) das Skalarprodukt für die Kosinusähnlichkeit. Jedes Dokument erhält den Wert seines besten Fensters und erscheint höchstens einmal. Ein langer Artikel hat dadurch mehr Chancen auf einen hohen Zufallstreffer. Die [Ranglisten](results/semantic.json) enthalten die Fensternummer ab eins, den Wert und die Filterentscheidung für die ersten fünf Dokumente. Die Startseite übernimmt die ersten drei Plätze derselben Liste.

### Was kostet eine Anfrage auf meinem Rechner?

Gemessen auf einem i9-9900K unter Windows mit vier CPU-Threads und quantisierten ONNX-Modellen. Die Dateigröße enthält Modell und Tokenizer. Die Ladezeit beginnt nach dem Download und der Prüfsummenkontrolle. Die Zeiten pro Frage gelten für das bereits geladene Modell nach dem Indexieren.

| Modell | Dateien | Laden | Index aufbauen | Anfrage p50 / p95 | Prozessspeicher nach 100 Fragen |
| --- | ---: | ---: | ---: | ---: | ---: |
| E5 Small | 135 MB | 608 ms | 5,0 s | 2,6 / 3,4 ms | 467 MB |
| MiniLM | 135 MB | 583 ms | 4,9 s | 2,1 / 3,0 ms | 466 MB |
| EmbeddingGemma | 330 MB | 1.116 ms | 72,6 s | 101,9 / 105,2 ms | 1.420 MB |

Die Spalte zum Speicher zeigt den gesamten Python-Prozess zum Messzeitpunkt. Für die spätere Website interessiert mich besonders der Unterschied zwischen den fertigen Dokumentvektoren und dem Modell. Die Vektoren belegen je nach Modell rund 0,72 oder 1,48 MB. Eine neue Frage muss aber mit demselben Modell eingebettet werden. Das wäre der große Download im Browser.

Mit `npm run profile:semantic` messe ich den Vergleich und die Sortierung der Vektoren in Node separat. Nach zwei Aufwärmrunden laufen 1.000 Anfragen pro Modell. Die Werte für die Einbettung stammen aus dem letzten lokalen Python-Lauf, sofern vorhanden. Die [gespeicherte Messung](results/semantic-profile.json) ist ein einzelner Durchlauf auf meinem Rechner. Die Browserlaufzeit ist noch offen.

### Was ich für die kombinierte Suche mitnehme

EmbeddingGemma löst mit Filter elf Fragen, bei denen die Wortsuche auf Platz eins danebenliegt. Gleichzeitig gehen 17 richtige erste Treffer verloren. Gerade diese beiden Gruppen würde ich als Erstes vergleichen, wenn beide Verfahren gemeinsam eine Rangliste erzeugen. Die [Einzelbeispiele](results/semantic.md) zeigen auch, bei welchen Fragen beide falsch liegen.

### Eigene Fragen

Für eine der gespeicherten Entwicklungsfragen verwendet `npm run semantic` den vorhandenen Anfragevektor. Bei jeder anderen Eingabe startet es einen lokalen Python-Prozess und übergibt die Frage per Standardeingabe. Dafür habe ich Python 3.13 verwendet. Unter Windows richte ich beispielsweise E5 so ein.

```powershell
py -3.13 -m venv .local/semantic
.local/semantic/Scripts/python.exe -m pip install -r semantic/requirements.txt
.local/semantic/Scripts/python.exe semantic/download.py e5
npm run semantic -- e5 "Warum schwankt meine Vorhersage so stark?"
```

Unter Linux und macOS verwende ich `python3.13` und `.local/semantic/bin/python`. Über `WIKI_PYTHON` kann ich einen anderen Python-Interpreter wählen. Für die anderen Modelle ersetze ich `e5` durch `minilm` oder `gemma`. Wird kein Modellname beim Download angegeben, lädt das Skript alle drei Modelle mit zusammen rund 601 MB. Lange Fragen über 128 Tokens inklusive Präfix und Sonderzeichen werden abgewiesen. Bei einem separaten CLI-Aufruf kommt die Ladezeit jedes Mal hinzu.

Die [Modelldateien und Prüfsummen](semantic/models.json) sind auf feste Versionen der ONNX-Exporte von [Xenova für E5](https://huggingface.co/Xenova/multilingual-e5-small), [Xenova für MiniLM](https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2) und [ONNX Community für EmbeddingGemma](https://huggingface.co/onnx-community/embeddinggemma-300m-ONNX) festgelegt. Die Gewichte bleiben unter `.local/models`. Für die Nutzung der Modelle gelten die jeweiligen Modellbedingungen. An Hugging Face gehen beim Herunterladen nur Dateianfragen.

Mit allen drei Modellen kann ich die gespeicherten Vektoren stichprobenartig prüfen. Für einen vollständigen Neuaufbau führe ich anschließend die drei Encoder-Läufe aus. Sie überschreiben die jeweiligen lokalen Vektordateien. Je nach Laufzeitumgebung kann es kleine numerische Abweichungen geben.

```powershell
.local/semantic/Scripts/python.exe semantic/download.py
.local/semantic/Scripts/python.exe semantic/test_encoder.py
.local/semantic/Scripts/python.exe semantic/encode.py e5
.local/semantic/Scripts/python.exe semantic/encode.py minilm
.local/semantic/Scripts/python.exe semantic/encode.py gemma
npm run benchmark
npm run profile:semantic
```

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
