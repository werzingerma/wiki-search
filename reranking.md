# Was passiert mit dem Treffer auf Platz drei?

Die Wortsuche hatte den richtigen Artikel schon gefunden. Dann sprang der Fallback an und schob ihn zwei Plätze nach hinten. Ich wollte wissen, ob ein zweites Modell die Reihenfolge wieder in Ordnung bringt.

[Suchlabor lokal starten](README.md#suchlabor-lokal-starten) · `preview.html#reranking`

## Wie ich eine richtige Antwort verloren habe

„Wie unterscheide ich ein festes Programm von einem Agenten?“ Für diese Frage hatte ich [Workflow oder Agent](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#72-i-workflow-oder-agent) als passende Antwort markiert. Der Artikel erklärt, wann ich die nächsten Schritte im Code festlegen kann und wann das Modell selbst eine Entscheidung treffen soll.

Die Wortsuche fand genau diesen einen Artikel. Weil darin nur drei von vier Suchbegriffen vorkamen, hat meine Suche zusätzlich EmbeddingGemma gefragt. Danach standen zwei andere Artikel vor dem richtigen. Der erste erklärt, wie viel Dokumentation ein Werkzeug braucht. Der zweite handelt davon, wie ich einen Agenten teste.

Ich könnte jetzt die Wörter im Suchindex anders gewichten. Mich interessiert aber erst einmal eine kleinere Frage. Wenn ich dem nächsten Modell genau die fünf Treffer gebe, die schon da sind, bekommt es dann die Reihenfolge besser hin?

## Zwei Texte in einem Durchlauf

Bei der semantischen Suche berechne ich die Vektoren für die Wiki-Artikel einmal im Voraus. Wenn jemand etwas sucht, brauche ich nur noch den Vektor der Frage. Der Vergleich mit den gespeicherten Vektoren geht schnell.

Für das Re-Ranking probiere ich einen [mehrsprachigen MiniLM Cross-Encoder](https://huggingface.co/cross-encoder/mmarco-mMiniLMv2-L12-H384-v1) aus. Er liest eine Frage zusammen mit einem Artikel und gibt für dieses Paar eine Zahl zurück. Bei fünf Treffern muss ich ihn fünfmal rechnen lassen. Dafür kann das Modell die Wörter der Frage schon beim Verarbeiten des Artikels berücksichtigen.

Ich nehme jeweils den Titel und den Anfang des Texts. Für die Frage, den Text und die Sonderzeichen zusammen ist bei 256 Tokens Schluss. Wenn etwas zu lang ist, kürze ich den Artikel. Das ist bei längeren Texten ein Nachteil. Ein passendes Beispiel ganz unten im Artikel sieht das Modell unter Umständen gar nicht.

## Drei oder fünf Kandidaten?

Im Versuch unten lässt sich die Zahl der neu bewerteten Treffer ändern. Bei drei bleiben Platz vier und fünf fest stehen. Bei fünf dürfen auch diese beiden Artikel nach vorne. Welche Antworten ich vorher als passend markiert habe, sieht das Modell in beiden Fällen erst gar nicht.

<!-- reranking -->

Bei der Agentenfrage geben die ersten drei Texte ein ziemlich eindeutiges Bild ab. „Workflow oder Agent“ bekommt −4,139. Die anderen beiden liegen bei −5,956 und −7,499. Der höchste Wert gewinnt. Bei drei Kandidaten steht die richtige Antwort damit wieder ganz oben.

Sobald ich fünf zulasse, kommt der bisherige vierte Artikel ins Spiel. [Den Zustand nach dem Agentenlauf prüfen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/evals.md) erreicht −3,545 und zieht vorbei. Jetzt steht die gesuchte Erklärung auf Platz zwei. Ihr Wert hat sich dabei überhaupt nicht geändert.

Die negativen Zahlen sind rohe Modellausgaben, sogenannte Logits. Ich benutze sie nur für die Reihenfolge innerhalb einer Frage. Die Schwelle 0,422 aus dem [ersten Versuch](report.md) gehört zur Kosinusähnlichkeit von EmbeddingGemma. Würde ich sie hier noch einmal anwenden, bliebe die Liste in diesem Beispiel komplett leer.

## Was bei den übrigen Fragen passiert

Die Agentenfrage kannte ich schon aus dem Abschlusstest. Gerade weil sie der Anlass für den Versuch war, wollte ich die Wirkung noch an anderen Fragen sehen. Ich habe vor dem ersten Lauf 30 weitere Beispiele aufgeschrieben und die passenden Artikel dazu markiert. Die Fragen sind von den Wiki-Texten abgeleitet. Sie sagen mir, was bei diesen Formulierungen passiert. Wie echte Besucher suchen, müsste ich separat untersuchen.

Die Tabelle zählt für jede Gruppe die richtigen ersten Treffer unter den beantwortbaren Fragen. Die erste Spalte mit Zahlen zeigt den bisherigen Fallback. Für die beiden anderen Spalten sortiere ich höchstens drei bzw. fünf Treffer neu.

| Fragensatz | Bisher | Drei | Fünf |
| --- | ---: | ---: | ---: |
| Entwicklung | 77/87 | 80/87 | 80/87 |
| Früherer Abschlusstest | 32/43 | 33/43 | 33/43 |
| Neue Gegenprobe | 19/24 | 20/24 | 20/24 |

Drei und fünf Kandidaten ergeben in jeder Zeile die gleiche Summe. Die einzelnen Treffer sind verschieden. Bei den 43 beantwortbaren Fragen aus Phase 07 gewinne ich mit drei Kandidaten drei richtige erste Treffer und verliere zwei. Mit fünf gewinne ich zwei und verliere einen.

Ein Beispiel, bei dem beide Einstellungen helfen, ist „Mein Netz erkennt immer dieselbe Kante an verschiedenen Stellen“. Die erste Suche schlägt [Netzwerk, HTTP und REST](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#7-d-netzwerk-http-und-rest) vor. Der Artikel über [CNNs und Bildverarbeitung](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#45-i-cnns-und-bildverarbeitung) steht direkt darunter. Der Cross-Encoder tauscht die beiden.

Bei der Frage „Warum ist eine fehlende Antwortzeit etwas anderes als null Sekunden?“ passiert etwas Ähnliches. Der erste Artikel erklärt, wie man Antwortzeiten misst. Der zweite erklärt, dass ein noch offenes Ticket gar keine Antwortzeit hat. Würde ich dort null eintragen, wäre es das schnellste Ticket im Datensatz. Genau diese Erklärung rückt durch das Re-Ranking nach vorne.

## Wo Sortieren nichts mehr bringt

„Ein Pronomen im Satz muss sich auf das richtige Wort beziehen“ zielt auf meine Notiz zu [Attention](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#47-i-attention-und-transformer). Die erste Suche gibt dafür eine leere Liste zurück. Hier hat der Cross-Encoder keine Arbeit und ich immer noch keine Antwort.

Bei vier der 24 beantwortbaren neuen Fragen fehlt jeder passende Artikel unter den ersten fünf Treffern. Selbst eine perfekte Sortierung könnte also nur 20 richtige erste Treffer erreichen. Diese Grenze habe ich in der kleinen Gegenprobe schon erreicht. Für eine weitere Verbesserung müsste ich mir ansehen, wie die Kandidaten ausgewählt werden.

Auch die beiden Fehlalarme bei sechs Fragen ohne Antwort bleiben bestehen. Solange ich nur die Reihenfolge ändere, wird aus einer gefüllten Liste keine leere. Aus demselben Grund bleibt der Recall über alle fünf Plätze gleich.

## Würde ich das in die Suche einbauen?

Von den 180 Fragen hatten 93 mindestens zwei Treffer. Für die Variante mit fünf Kandidaten musste ich insgesamt 341 Frage-Text-Paare bewerten. Auf meinem Rechner brauchte die zweite Stufe bei diesen 93 Fragen im Median rund 123 ms, beim 95. Perzentil rund 166 ms. Gemessen habe ich mit vier CPU-Threads, nach einer Aufwärmfrage und ohne die erste Suche. Das sind lokale Python-Messungen. Im Browser habe ich die Geschwindigkeit dieses zweiten Modells noch nicht gemessen.

Das quantisierte Modell und der Tokenizer belegen zusammen rund 136 MB. Bei den Entwicklungsfragen spare ich mit drei statt fünf Kandidaten 62 Paarbewertungen. Den Modell-Download spare ich dadurch nicht.

Für mein Wiki lasse ich die normale Suche deshalb vorerst so, wie sie ist. Zum Ausprobieren reichen die gespeicherten Werte. Wenn ich an der Suche weiterarbeite, würde ich zuerst die vier Fragen untersuchen, bei denen der richtige Artikel schon in der ersten Runde fehlt.

[Alle Messungen](results/rerank.md) · [Versuchsplan](reranking-plan.md) · [Lokal ausprobieren](README.md#phase-08)
