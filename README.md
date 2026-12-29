# Wiki Search

Wenn ich „Overfitting“ eingab, fand ich [meine Notiz](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance) sofort. Bei „Mein Modell lernt auswendig“ blieb die Liste leer. Löschte ich das erste Wort, tauchte die Notiz wieder auf. An diesem kleinen Unterschied hat der Versuch angefangen.

Die 113 Texte stammen aus einer früheren Version meines Wikis. Die Treffer führen direkt zu den damaligen Textstellen auf GitHub. Die interaktive Suche lässt sich lokal starten. Der heutige [Engineering Atlas](https://werzingerma.github.io/#baum) hat eine eigene Suche.

[Abschlussbericht](final.md) · [Suche im Terminal](#selbst-ausprobieren) · [Suchlabor lokal starten](#suchlabor-lokal-starten)

In **Phase 01** habe ich die Suche meines damaligen Entwickler-Wikis nachgebaut. In **Phase 02** habe ich die Wortsuche verbessert und in **Phase 03** drei lokale Embedding-Modelle ausprobiert. In **Phase 04** habe ich untersucht, wann es sich lohnt, ein Modell dazuzunehmen. In **Phase 05** habe ich die Suche ins Wiki eingebaut.

[Hybride Suche](results/hybrid.md) · [Semantische Suche](results/semantic.md) · [Wortsuche](results/keyword.md) · [Ursprüngliche Messung](results/baseline.md) · [Entwicklungsfragen](data/dev.tsv)

## Phase 10

[Vorab festgelegte Regeln](final-plan.md) · [Ergebnisse](results/final.md) · [Eingaben](data/final.tsv)

In der normalen Suche probiere ich bei einer leeren Liste eine weitere Schreibweise aus. Dazu muss die gesamte Eingabe im Wörterbuch stehen. Die Suche zeigt an, welche Schreibweise den Treffer geliefert hat. Mit „F1-Score“ kann ich das ohne Modell ausprobieren. Der [Abschlussbericht](final.md) erklärt auch, warum ich die Schwelle bei 0,422 lasse.

Nach `npm ci` prüft `npm run check:final` die 298 Fälle gegen den gespeicherten Stand. `npm test` prüft unter anderem die Freigaberegeln mit absichtlich verschlechterten Ranglisten. Für eine neue Referenz erzeugt `npm run benchmark:final` beide Berichte neu. Diese Dateien erst nach Prüfung der Unterschiede übernehmen.

Die 88 zusätzlichen Bezeichnungen stammen aus [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) unter CC0. Der [gespeicherte Auszug](data/wikidata.json) enthält die jeweilige Revision. Der Test läuft offline. Nur für eine neue Erhebung fragt `node scripts/final-source.js` die aktuellen Bezeichnungen ab und ersetzt den Auszug. Dann erstelle ich mit `node scripts/final-cases.js` die Tabelle und mit `python semantic/final.py` die Fragevektoren in der Python-Umgebung aus Phase 03. Bei einer neuen Erhebung muss ich die Zuordnung zu den Artikeln erneut prüfen.

## Phase 09

Warum finde ich den Artikel zur Klassifikation mit „F1“, aber nicht mit „F1-Score“? Im [lokalen Vergleich](#suchlabor-lokal-starten) (`#kandidaten`) kann ich die Worttreffer, den Grenzwert der Vektorsuche und die gemeinsame Liste für 210 Fragen durchgehen. Die 30 neuen Fragen testen gezielt das Wörterbuch. Ich werte sie getrennt von den älteren Fragen aus.

[Bericht](retrieval.md) · [Versuchsplan vor dem Lauf](https://github.com/werzingerma/wiki-search/commit/3fa82585b99fad8e5880f33b2a0dca2f9e10da4e) · [Wörterbuch](data/expansion.json) · [Alle Ergebnisse](results/retrieval.md)

Nach `npm ci` berechnet `npm run benchmark:retrieval` die Ranglisten aus den gespeicherten Vektoren. Mit `npm run profile:retrieval` messe ich die Laufzeit ab dem fertigen Fragevektor. Die erste Runde wärmt die Indizes auf. In sieben weiteren Runden wechselt die Reihenfolge der Verfahren. Ich sortiere die 1.470 Zeiten je Variante und nehme den Wert an der aufgerundeten Position für das jeweilige Perzentil. Für die Vektorbytes zähle ich ausschließlich die Dokumentmatrix. Wer die zwei zusätzlichen Indizes und die neuen Fragevektoren mit dem lokalen Gemma-Modell aus Phase 03 neu berechnen will, startet `python semantic/retrieval.py` vor dem Benchmark.

| Windows · Node 22.15.0 | Median in ms | p95 in ms | Vektorbytes |
| --- | ---: | ---: | ---: |
| Bisher | 1,079 | 1,241 | 1 477 632 |
| Wörterbuch | 1,079 | 1,237 | 1 477 632 |
| Kurze Abschnitte | 2,011 | 2,213 | 2 826 240 |
| Ohne Überlappung | 0,977 | 1,142 | 1 302 528 |
| RRF | 1,118 | 1,271 | 1 477 632 |
| Kombiniert | 2,060 | 2,232 | 2 826 240 |
| Schwelle 0,350 | 1,085 | 1,252 | 1 477 632 |

## Phase 08

In der [lokalen Demo](#suchlabor-lokal-starten) (`#reranking`) kann ich für 180 Fragen zwischen der bisherigen Reihenfolge und der Neusortierung der ersten drei oder fünf Treffer wechseln. Bei der Agentenfrage aus Phase 07 landet die passende Antwort mit drei Kandidaten auf Platz eins, mit fünf auf Platz zwei. In der neuen Gegenprobe kommt eine richtige erste Antwort dazu. Bei vier Fragen fehlt die passende Antwort schon in der Ausgangsliste.

[Projektbericht](reranking.md) · [Versuchsplan vor dem Lauf](https://github.com/werzingerma/wiki-search/commit/72493e722ba1df6d0c197b862a34b63534d152e5) · [Neue Fragen](data/probe.tsv) · [Alle Varianten](results/rerank.md)

### Ohne Modell-Download

Nach `npm ci` zeigt `npm run rerank -- holdout-019` die ursprünglichen Plätze, beide neuen Reihenfolgen und die rohen Modellwerte. Auch `dev-035` und `probe-003` sind interessante Gegenbeispiele. Mit `npm run benchmark:rerank` erzeuge ich die Berichte aus den gespeicherten Modellwerten. `npm run check` vergleicht auch die Ergebnisse aus Phase 08. Der frühere Abschlusstest dient jetzt als Regressionstest.

### Eigene Frage und lokale Messung

Ich verwende die [Python-Umgebung aus Phase 03](#eigene-fragen). Mit aktiviertem Interpreter führe ich im Repository diese Befehle aus.

```sh
python semantic/download.py gemma
python semantic/rerank.py --download
npm run rerank -- "Wieso werden meine Vorhersagen bei unbekannten Daten schlechter?"
```

Bei einer exakten Übereinstimmung mit einem gespeicherten Beispiel verwende ich dessen Werte. Für eine neue Frage läuft der Fallback wie im Wiki. Nur bei mindestens zwei Treffern kommt der Cross-Encoder zum Einsatz. Die Bewertungen eigener Fragen bleiben offen.

Um alle Modellwerte lokal neu zu berechnen, starte ich `python semantic/rerank.py` und anschließend `npm run benchmark:rerank`. Das Python-Skript überschreibt die neuen Anfragevektoren und Paarwerte. Das Laufzeitprotokoll landet unter `.local/rerank-profile.json`. Die erste Messung hatte einen Aufwärmdurchlauf und einen Durchlauf in fester Reihenfolge über die drei Fragensätze. Hardware und Rundung können die Werte beeinflussen. Die Inferenz läuft mit ONNX Runtime auf der CPU. Beide Modelle sind über Revision und Prüfsummen festgelegt. Die Gewichte bleiben lokal.

## Phase 07

Im [Projektbericht](report.md) gehe ich von der ersten MiniSearch-Konfiguration bis zum Test mit 50 zurückgelegten Fragen. Die [Ergebnistabelle](results/holdout.md) zeigt die einzelnen Treffer.

Die Wortsuche beantwortet 29 von 43 Fragen auf Platz eins. Mit dem optionalen Fallback sind es 32. Vier Treffer kommen dazu und einer geht verloren. Bei den sieben Fragen ohne Antwort steigt die Zahl der Fehlalarme von zwei auf drei. Der Fallback brauchte 31 Modellanfragen. Die Variante, die Gemma nur bei leerer Wortliste aufruft, kommt mit 13 Anfragen auf dieselben Summen. Bei der Frage zur Maskierung und der zum Agenten liefern die beiden Varianten aber unterschiedliche erste Treffer.

### Die Messung wiederholen

1. Nach `npm ci` vergleicht `npm run check` die neu berechneten Entwicklungs- und Abschlussergebnisse mit den gespeicherten Dateien. Die Vektoren liegen im Repository. Dafür brauche ich weder Python noch einen Modelldownload.
2. Mit `npm run holdout` schreibe ich nur die [Abschlusstabellen](results/holdout.md) und die [Ranglisten](results/holdout.json) neu. `npm run benchmark` bleibt auf die Entwicklungsfragen beschränkt.
3. Optional kann ich nach der [Python-Einrichtung](#eigene-fragen) mit `python semantic/download.py` alle drei Modelle laden und mit `python semantic/holdout.py` die Anfragevektoren neu berechnen. Dafür verwende ich jeweils den Interpreter der virtuellen Umgebung. Die Dokumentvektoren bleiben unverändert. Rundungsunterschiede zwischen Systemen können die Binärdateien verändern.

Der [Auswertungsplan](evaluation-plan.md) steht seit [471b49a](https://github.com/werzingerma/wiki-search/commit/471b49a88783d3722f02bd7d253abc1bcd2fd590) fest. Das Skript kontrolliert vor der Messung die Prüfsummen des eingefrorenen Stands. Es übernimmt die sechs Schwellen aus Phase 04 und bestimmt keine neuen. Pro Ansicht laufen 51 Varianten. Die weiteren Vergleiche dienen der Einordnung. Auf diesen Fragen würde ich keine neue Konfiguration auswählen.

Die folgenden Abschnitte beschreiben den jeweiligen Entwicklungsstand vor dem Abschlusstest. Die 50 Fragen sind seit Phase 07 ein Regressionstest. Für eine neue unabhängige Messung brauche ich einen frischen Fragensatz.

## Selbst ausprobieren

Ich verwende Node.js 22.15.0 und npm. Alle Dokumente, Entwicklungsfragen und vorberechneten Vektoren liegen im Repository. Nach der Installation funktioniert der Vergleich offline. Für eigene Fragen an ein Embedding-Modell brauche ich zusätzlich [Python und das jeweilige Modell](#eigene-fragen).

```sh
git clone https://github.com/werzingerma/wiki-search.git
cd wiki-search
npm ci
npm run query -- "Overfitting"
npm run query -- "Mein Modell lernt auswendig"
npm run query -- --compare "Lernarte"
npm run hybrid -- "Warum ist mein Modell nur auf den Trainingsdaten gut?"
npm run hybrid -- --method weighted75 "Wie finde ich Namen vor dem Aufruf eines Sprachmodells?"
npm run hybrid -- --method rrf --model e5 --home "Random Forest"
npm run semantic -- gemma "Warum ist mein Modell nur auf den Trainingsdaten gut?"
npm run semantic -- e5 "Mein Modell lernt auswendig"
npm run semantic -- minilm "Random Forest"
npm test
npm run check
```

`npm run query` zeigt die ersten fünf Treffer der neuen Vollsuche und die bis zu drei Vorschläge für die Startseite. Mit `--compare` sehe ich auch die bisherige Suche und alle Zwischenschritte samt Suchbegriffen. Mit `npm run check` berechne ich die Ergebnisse im Speicher neu und vergleiche sie mit den gespeicherten Berichten. `npm run benchmark` schreibt die Berichte neu.

## Suchlabor lokal starten

Die letzte Angular-Version enthält die Vergleiche bis Phase 10. Ich verwende dafür Git, Node.js 22.15 und npm. In einem freien Ordner lade ich nur den benötigten Teil des damaligen Portfolios.

```sh
git clone --filter=blob:none --no-checkout https://github.com/werzingerma/werzingerma.github.io.git wiki-search-demo
cd wiki-search-demo
git sparse-checkout set _engineering
git checkout --detach 6f2551675d870046493d7bf11d0befa1122934e2
cd _engineering
npm ci
npm run build
```

Danach öffne ich `preview.html` im Browser und hänge `#suchlabor` an die Adresse an. Bei der Frage zur Temperatur kann ich die Schwelle von 0,422 auf 0,410 senken und direkt sehen, welcher Treffer dazukommt. Die Beispiele funktionieren ohne Modelldownload.

| Ansicht | Adressende |
| --- | --- |
| Vollsuche | `preview.html#suche` |
| Suchlabor | `preview.html#suchlabor` |
| Erster Abschlusstest | `preview.html#wiki-search` |
| Re-Ranking | `preview.html#reranking` |
| Auswahl der Treffer | `preview.html#kandidaten` |
| Abschlussvergleich | `preview.html#suchprojekt` |

Für eigene Fragen mit dem Sprachmodell starte ich im selben Ordner `npm start` und öffne `http://localhost:4200/#suche`. Erst wenn ich die semantische Suche einschalte, lädt der Browser die Modelldaten.

## Phase 06

### Ab wann lohnt sich ein zusätzlicher Treffer?

Im [Suchlabor](#suchlabor-lokal-starten) starte ich mit der Frage zur Temperatur. Mit EmbeddingGemma und einer Schwelle von 0,422 bleibt die Liste der hybriden Suche leer. Wechsle ich auf 0,410, bekomme ich den Artikel über Sampling. Eigentlich würde ich die Schwelle jetzt so lassen.

Dann probiere ich „GitHub Rechnung als PDF herunterladen“. Im Wiki gibt es dafür keine Anleitung. Das Modell schlägt trotzdem meinen wissenschaftlichen Bericht vor. Dessen Ähnlichkeit zur Frage ist mit 0,421 sogar etwas höher als die des richtigen Sampling-Artikels zu seiner Frage. Mit einer einzigen Schwelle kann ich diese beiden Fälle also nicht so trennen, wie ich es gern hätte.

Im Diagramm wechsle ich deshalb zwischen „Richtiger erster Treffer“ und „Fehlalarme“. Bei der niedrigeren Schwelle gehen die richtigen ersten Treffer der hybriden Suche von 77 auf 79 hoch. Bei den 13 Fragen ohne Antwort steigt die Zahl der Fehlalarme von einem auf zwei. Die Auswahl unter dem Diagramm hilft beim Durchblättern der einzelnen Fragen. Sie verändert die Messreihe oben nicht.

### Wie kommen die Zahlen ins Wiki?

Beim Build übernehme ich die 100 Entwicklungsfragen samt Bewertungen und die fünf besten Dokumente pro Frage und Modell. Ich rechne dafür mit den gespeicherten Vektoren und behalte die ungerundeten Werte. „Angular Material“ ist ein guter Grund dafür. Der beste Gemma-Treffer liegt bei ungefähr 0,40965. Auf drei Stellen gerundet sieht er aus, als würde er die Schwelle von 0,410 schaffen.

Beim Verschieben des Reglers berechnet der Browser die Trefferlisten und die Metriken neu. Für die Beispiele brauche ich weder Python noch einen Modelldownload. Der [Abgleich in der archivierten Demo](https://github.com/werzingerma/werzingerma.github.io/blob/6f2551675d870046493d7bf11d0befa1122934e2/_engineering/scripts/test.mjs) prüft alle drei Modelle mit den beiden voreingestellten Schwellen gegen die Ergebnisse in diesem Repository.

Bei einer eigenen Frage fehlen mir die Relevanzurteile. Ich kann die Reihenfolge vergleichen, aber daraus keinen Recall berechnen. Dafür lasse ich auf Wunsch EmbeddingGemma lokal laufen. Im Suchlabor berechne ich die reine Modellliste auch bei vollständigen Worttreffern, damit ich sie danebenlegen kann. Die hybride Liste folgt weiterhin der Regel aus Phase 04.

## Phase 05

### Was passiert im Browser?

Bei „Mein Modell lernt auswendig“ steht Overfitting jetzt direkt an erster Stelle. Dafür reicht schon die Wortsuche. Zum Ausprobieren der zweiten Suche gebe ich in der [lokalen Vollsuche](#suchlabor-lokal-starten) „Warum ist mein Modell nur auf den Trainingsdaten gut?“ ein. Zuerst steht dort der Artikel über kleine Sprachmodelle. Wenn ich unter „Semantische Suche“ das Modell einschalte, rückt Overfitting nach vorne.

Die Wortsuche läuft bei jedem Tastendruck. Wenn der erste Treffer unvollständig ist oder die Liste leer bleibt, wartet die zweite Suche 350 ms nach der letzten Eingabe. Dann berechnet ein Web Worker die Einbettung der Frage mit ONNX Runtime und WebAssembly. Für die Dokumente liegen die Vektoren schon vor. Auch wenn die Berechnung ein bisschen dauert, kann ich weitertippen. Eine verspätete Antwort auf eine frühere Eingabe wird verworfen.

Für den ersten Start lädt der Browser rund 330 MB Modelldaten von Hugging Face und 14 MB für Laufzeit und Index von der Website. Beim Test ist mir aufgefallen, dass Chrome zwei der drei Modelldateien gespeichert hat. Ausgerechnet die größte mit 309 MB fehlte nach dem Neuladen. Ich zerlege sie deshalb zum Speichern in vier Teile. Vor der Berechnung prüfe ich die wieder zusammengesetzte Datei gegen die hinterlegte Prüfsumme. Die Fragen gehen an keinen Suchdienst.

### Zwei Stellen, an denen ich aufpassen muss

- Ein neuer Absatz kann die Vektoren verändern, selbst wenn die Artikel-ID gleich bleibt. Deshalb prüft der Build den Inhalt aller Suchfelder gegen den Stand, aus dem ich die Vektoren berechnet habe. Bei einer Abweichung bleibt die Wortsuche aktiv und die Modelloption verschwindet bis zur nächsten Aktualisierung.
- Eine lange Eingabe ist nicht automatisch ein guter Test für das Tokenlimit. Ich hatte 140-mal „Beispiel“ eingegeben. Die Wortsuche zählt das als einen bekannten Begriff und startet das Modell gar nicht. Erst mit einem unbekannten Wort lande ich tatsächlich im Test für zu lange Modellanfragen.

Die archivierte Angular-Anwendung bindet die Suchlogik aus diesem Repository über einen festen Commit ein. Der [Browsertest](https://github.com/werzingerma/werzingerma.github.io/blob/6f2551675d870046493d7bf11d0befa1122934e2/_engineering/scripts/search-browser.mjs) vergleicht beide Eingabefelder mit den Ergebnissen aus Phase 02. Im optionalen Lauf mit dem echten Modell vergleiche ich die ersten fünf Treffer der 39 Fallback-Fragen mit Phase 04. Die 50 Abschlussfragen bleiben außen vor.

[Einbindung in Angular](https://github.com/werzingerma/werzingerma.github.io/blob/6f2551675d870046493d7bf11d0befa1122934e2/_engineering/src/wiki-search.ts) · [Berechnung im Worker](https://github.com/werzingerma/werzingerma.github.io/blob/6f2551675d870046493d7bf11d0befa1122934e2/_engineering/src/embedding.worker.js)

## Phase 04

### Wann lohnt sich die zweite Suche?

„Warum ist mein Modell nur auf den Trainingsdaten gut?“ Die Wortsuche behält nach dem Kürzen drei Begriffe übrig. Der erste Treffer passt zu „Modell“ und „gut“. Ausgerechnet „Trainingsdaten“ fehlt. So lande ich bei [kleinen Sprachmodellen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#57-d-kleine-modelle-und-knowledge-distillation), obwohl ich eigentlich wissen möchte, warum mein Modell bei neuen Daten schlechter abschneidet.

An der Stelle probiere ich einen **Fallback** aus. Ich schaue zuerst, wie viele Suchbegriffe der erste Worttreffer abdeckt. Fehlt mindestens einer oder ist die Liste leer, frage ich das Modell. Bei dieser Frage findet EmbeddingGemma [Overfitting](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance) mit einer Ähnlichkeit von 0,517. Der Artikel kommt nach vorne. Mit den übrigen Worttreffern fülle ich freie Plätze auf. Schafft kein Vorschlag die Schwelle, bleibt die Wortsuche so, wie sie war.

Was mir bei der Regel durchrutscht, sehe ich an „Wie finde ich Namen vor dem Aufruf eines Sprachmodells?“. Im ersten Artikel kommen alle vier gesuchten Wortstämme vor. Der Text handelt aber von Werkzeugen für Agenten. Die [Notiz zum Datenschutz](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) steht auf Platz zwei. Der Fallback springt gar nicht an.

### Was passiert, wenn ich beide Listen zusammenlege?

Für die Vollsuche nehme ich die ersten fünf Dokumente jeder Liste, für die Startseite jeweils drei. Bei den Modelltreffern gilt zusätzlich die Schwelle aus dem jeweiligen Versuch. Jedes Dokument kann am Ende nur einmal vorkommen.

- **Reciprocal Rank Fusion** interessiert sich nur für die Reihenfolge. Platz eins gibt `1 / 61` Punkte, Platz zwei `1 / 62` und so weiter. Steht ein Dokument in beiden Listen, addiere ich die Punkte. Zwei zweite Plätze schlagen damit einen einzelnen ersten Platz.
- **Gewichtete Suche** berücksichtigt die Abstände. Dazu teile ich jeden Wert durch den besten Wert seiner Liste. Bei 75 % Wortgewicht rechne ich `0,75 × Wortwert + 0,25 × Modellwert`. Fehlt ein Dokument in einer Liste, bekommt es dort null Punkte. Damit rückt beim Beispiel mit den Namen der Datenschutzartikel nach vorne. Ich teste zusätzlich 25 und 50 % Wortgewicht.

Bei Gleichstand gilt zuerst die Reihenfolge der Wortsuche, dann die der Modelltreffer. Bei Kennungen mit Buchstaben und Ziffern bleibe ich immer bei der Wortsuche. Wenn ich nach `E18` suche, hilft mir ein ähnlich klingender Artikel zu `E17` wenig. Diese Regel greift auch bei Begriffen wie `GPT4`. Das kann zu streng sein.

### Welche Variante würde ich einbauen?

Bei „Support Telefonnummer“ liefert die Wortsuche einen falschen Treffer. Bei „GitHub Rechnung als PDF herunterladen“ passiert das Gleiche mit EmbeddingGemma. Zusammen komme ich auf zwei Fehlalarme. Deshalb probiere ich neben der Grenze aus Phase 03 (0,410) auch den ersten Tausendstelschritt über dem höchsten Modellwert der 13 unbeantwortbaren Fragen aus (0,422).

| Vollsuche mit EmbeddingGemma | Platz 1 richtig | Fehlalarme | Fragen ans Modell |
| --- | ---: | ---: | ---: |
| Nur Wortsuche | 72/87 | 1/13 | 0/100 |
| Reciprocal Rank Fusion ab 0,422 | 76/87 | 1/13 | 98/100 |
| 75 % Wortgewicht ab 0,422 | 77/87 | 1/13 | 98/100 |
| Modell nur bei leerer Liste ab 0,422 | 75/87 | 1/13 | 18/100 |
| Fallback ab 0,422 | 77/87 | 1/13 | 39/100 |
| Fallback ab 0,410 | 79/87 | 2/13 | 39/100 |

Fürs Wiki würde ich zuerst die Wortsuche einbauen und den **Fallback ab 0,422** zum Zuschalten anbieten. Auf diesen Fragen bleiben alle 72 richtigen ersten Treffer erhalten und fünf kommen dazu. Die strengere Grenze kostet mich die Antworten zur Temperatur und zur früheren Trainingsrunde. Wenn ich die ganze Trefferliste ansehe, schneidet die gewichtete Suche etwas besser ab. Sie findet unter den ersten fünf im Mittel 83,3 % der relevanten Dokumente, der Fallback 81,7 %.

Die 39 Modellanfragen sind keine 39 Downloads. Schon eine einzige neue Frage kann beim ersten Mal rund 330 MB für EmbeddingGemma erfordern. Für die Messung verwende ich die gespeicherten Vektoren aus Phase 03. Wie lange jemand im Browser wartet, ist noch offen.

Als Gegenprobe habe ich lokal „Wieso werden meine Vorhersagen bei unbekannten Daten schlechter?“ eingegeben. Diesmal steht Overfitting erst auf Platz drei. Die Formulierung ist außerhalb der 100 Entwicklungsfragen. Mit denen habe ich sowohl die Schwellen gewählt als auch die Varianten verglichen. Die 50 Abschlussfragen bleiben für den späteren Test übrig.

### Eine Frage selbst nachverfolgen

`npm run hybrid` startet mit dem strengeren Fallback und EmbeddingGemma. Die Ausgabe zeigt die Abdeckung des besten Worttreffers und zu jedem Ergebnis den ursprünglichen Wortrang und die Kosinusähnlichkeit, sofern es in der jeweiligen Liste vorkam. Bei vollständigen Worttreffern bleiben die Vektordateien geschlossen. Fehlt für eine eigene Frage das lokale Modell, bekomme ich einen Hinweis und die Worttreffer.

Mit `--method` wähle ich `rrf`, `weighted25`, `weighted50`, `weighted75`, `empty` (nur bei leerer Liste) oder `fallback`. Mit `--standard` verwende ich die Grenze aus Phase 03. `--model` nimmt `gemma`, `e5` oder `minilm` an. `--home` schaltet auf die Startseite um.

[Alle Messungen und einzelne Suchfragen](results/hybrid.md) · [Suchlogik](src/hybrid.js) · [Tests](test/hybrid.test.js)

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

Der knappe Fall ist für mich „Warum ändert sich die Antwort bei höherer Temperatur?“. EmbeddingGemma findet den richtigen [Abschnitt zum Sampling](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#52-i-sampling-temperature-top-k-und-top-p) mit 0,412. Die Frage „GitHub Rechnung als PDF herunterladen“ landet bei 0,421 im [Projekt für wissenschaftliche Berichte](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/osws.md). Drehe ich die Schwelle hoch genug, um die falsche Anleitung zu entfernen, verliere ich vorher die richtige.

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

Dieser optionale Abgleich verwendet die ursprüngliche Suche aus Phase 01. Dafür brauche ich Chrome und eine separate Kopie des Portfolios. Ich beginne im gemeinsamen übergeordneten Ordner der beiden Repositories.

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

Der [Browsertest](scripts/parity.js) gibt die Entwicklungsfragen in beide Eingabefelder ein und vergleicht alle zurückgegebenen IDs in ihrer Reihenfolge mit **Phase 01**. Beim ersten Durchlauf stimmten alle 200 Listen überein. Die CI prüft die gespeicherten Ergebnisse aller vier Phasen und die Tests für Daten und Metriken ohne zweites Repository.

Um die Dokumente erneut zu exportieren, liest `node scripts/export.js ../werzingerma.github.io/_engineering/src/generated.ts` die vom Portfolio erzeugten Daten und gibt nur die Suchfelder und IDs als JSON aus. Das Skript führt die Datei nicht aus. Bei einem neuen Stand des Wikis würde ich den bisherigen Korpus als eigene Version behalten, die Ziel-IDs prüfen und alle Varianten noch einmal mit demselben Stand vergleichen.
