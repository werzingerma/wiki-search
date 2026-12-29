# Was aus meiner Wiki-Suche geworden ist

Tippe ich „F1-Score“ in die Suche, bekomme ich jetzt den Artikel über Klassifikation. Direkt darüber steht, dass die Suche „F1“ verwendet hat. Für diese kleine Änderung habe ich am Ende mehr Tests gebraucht als für den eigentlichen Code.

[Suchlabor lokal starten](README.md#suchlabor-lokal-starten) · `preview.html#suchprojekt`

## Angefangen hat es mit einem Füllwort

„Mein Modell lernt auswendig“ war eine der ersten Fragen, mit denen ich die Suche ausprobiert habe. Ich wusste, dass es einen [Artikel über Overfitting](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance) gibt. Trotzdem bekam ich eine leere Liste. Nachdem ich „Mein“ gelöscht hatte, stand der Artikel auf Platz eins.

Damals mussten alle Wörter der Anfrage irgendwo im Text stehen. Das ließ sich schnell ändern. Schwieriger fand ich die Frage, woran ich nach der Änderung merke, ob die Suche an anderer Stelle schlechter geworden ist.

Ich habe deshalb 113 Texte aus dem Portfolio exportiert und die Suche in ein [eigenes Repository](https://github.com/werzingerma/wiki-search) gelegt. Die Startseite und die Vollsuche bekommen dieselbe Frage. Auf der Startseite hat der Titel mehr Gewicht und die Liste endet schon nach drei Vorschlägen. Wenn ich nur die Vollsuche teste, übersehe ich unter Umständen genau den Fehler, den ich beim ersten Besuch der Seite sehen würde.

## Was die einzelnen Versuche gebracht haben

Zuerst habe ich 100 Fragen zum Entwickeln genommen und weitere 50 zurückgelegt. Für jede Frage habe ich vorher markiert, welche Artikel ich selbst öffnen würde. Wenn es im Wiki keine Antwort gibt, soll die Liste leer bleiben. Das ist zum Beispiel bei „Wie lange ist mein Paket unterwegs?“ der Fall.

Mit Wortstämmen, alternativen Schreibweisen und einer vorsichtigen Tippfehlerkorrektur kam ich ziemlich weit. Bei den 43 beantwortbaren Fragen aus dem [ersten Abschlusstest](report.md) stieg die Zahl richtiger erster Treffer von 11 auf 29. Mit EmbeddingGemma als zweiter Suche waren es 32. Die drei zusätzlichen Treffer kosteten mich einen weiteren Fehlalarm.

Für die Vektorsuche habe ich E5, MiniLM und EmbeddingGemma verglichen. Im [lokalen Suchlabor](README.md#suchlabor-lokal-starten) kann ich eine Frage auswählen und die Schwelle verschieben. Am meisten habe ich dabei von den Beispielen gelernt, bei denen zwei fast gleiche Werte zu unterschiedlichen Entscheidungen führen sollten.

Dann habe ich ein zweites Modell die [ersten fünf Treffer sortieren lassen](reranking.md). Bei vier von 24 beantwortbaren Fragen aus einer neuen Gegenprobe fehlte der richtige Artikel bereits in der Liste. Für diese vier Fälle hätte ich mir das Sortieren sparen können. Deshalb habe ich mir als Nächstes [die Auswahl der Treffer](retrieval.md) angesehen. Dort bin ich wieder bei einem einzelnen Wort gelandet. Der Artikel enthält „F1“, aber die Suche verlangt auch „Score“.

## Woher die letzten 88 Begriffe kommen

Beim Test des Wörterbuchs hatte ich ein ziemlich offensichtliches Problem. Wer „Faltungsnetz“ als zweite Schreibweise für „CNN“ einträgt und anschließend nach „Faltungsnetz“ sucht, prüft vor allem, ob der eigene Eintrag funktioniert.

Für die Schlussprobe habe ich Fachthemen aus meinen Notizen ausgewählt und jedem Thema passende Artikel zugeordnet. Dazu kommen zwölf Themen aus dem Hardwarebereich, für die ich keine passende Seite habe. Ein Skript übernimmt die deutschen und englischen Hauptbezeichnungen aus [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing). Welche Version ich jeweils verwendet habe, steht im [gespeicherten Auszug](data/wikidata.json).

Beim Entfernen von Duplikaten ignoriere ich Großschreibung, Leerzeichen und Satzzeichen. Dadurch zählt „F1 score“ nach „F1-Score“ kein zweites Mal. Es bleiben 68 Begriffe mit passender Seite und 20 ohne. Die Formulierungen stammen aus einer anderen Quelle. Die Auswahl der Themen und die Bewertung der Artikel kommen weiterhin von mir. Außerdem können zwei Begriffe dasselbe Thema meinen. Über ganze Fragen von Besuchern sagt diese Probe wenig aus.

## Eine bessere Zahl und sieben neue Fehler

Mit der bisherigen Schwelle von 0,422 steht bei 52 der 68 Begriffe der richtige Artikel ganz oben. Bei 0,350 sind es 57. In beiden Fällen bekomme ich einen Fehlalarm bei 20 Begriffen ohne passende Seite. Wenn ich nur diese Zahlen vor mir hätte, würde ich die Schwelle senken.

Ein Beispiel dafür ist „mean reciprocal rank“. Mit der niedrigeren Schwelle steht [Retrieval-Metriken](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#81-i-retrieval-metriken) vorne. Dort steht, wie ich den Kehrwert des Rangs über mehrere Fragen mittle. Die bisherige Suche schlägt zuerst den Überblick zu hybrider Suche vor.

Im Vergleich unten kann ich dieselben Einstellungen auch mit den älteren Fragen ausprobieren. Am besten wechsle ich von „MRR“ zu „Rechnung“. Die Ergebnisse sind gespeichert, das Modell muss ich dafür nicht herunterladen.

<!-- final -->

Bei „GitHub Rechnung als PDF herunterladen“ steht mit der lockeren Schwelle plötzlich ein Bericht über die Arbeit mit Quarto ganz oben. In den früheren Tests kommen insgesamt sieben solche Fehlalarme dazu. Bei einer weiteren Frage verdrängt die Änderung sogar den letzten passenden Artikel aus den ersten fünf.

Auch die Kombination aus kurzen Abschnitten, Wörterbuch und zusammengeführten Ranglisten scheidet aus. Sie fragt bei allen 88 externen Begriffen das Modell an. Bisher waren es 58. Gleichzeitig sinkt die Zahl richtiger erster Treffer von 52 auf 51.

## Was ich tatsächlich eingebaut habe

Für eine leere Liste gibt es jetzt einen zweiten Versuch. Ich entferne Leerzeichen am Rand und prüfe, ob die **gesamte Eingabe** als alternative Schreibweise im Wörterbuch steht. Für „kNN“ versuche ich „k-NN“. Bei „kNN für mein Projekt“ lasse ich den Satz in Ruhe. Wenn die erste Suche schon etwas gefunden hat, behalte ich die Liste so, wie sie ist.

Bei „Principal Component Analysis“ sieht man, warum die Reihenfolge wichtig ist. Ohne Modell hilft die Abkürzung „PCA“. Mit eingeschalteter Vektorsuche finde ich den Artikel bereits über die ursprüngliche Eingabe. In diesem Fall gibt es keinen Grund, die Abkürzung anzuzeigen.

Die Tabelle zählt nur richtige erste Treffer in der Vollsuche. Die 246 beantwortbaren Eingaben umfassen auch die Beispiele, an denen ich die Suche entwickelt habe.

| Fragen mit passendem Artikel | Vorher | Jetzt |
| --- | ---: | ---: |
| Alle, nur Wortsuche | 152/246 | 159/246 |
| Alle, mit Modell | 191/246 | 196/246 |
| Davon externe Begriffe, nur Wortsuche | 35/68 | 35/68 |
| Davon externe Begriffe, mit Modell | 52/68 | 52/68 |

Die fünf zusätzlichen richtigen ersten Treffer mit Modell stammen aus den früheren Versuchen. Vier davon sind aus dem Test, den ich zusammen mit dem Wörterbuch geschrieben habe. Bei den externen Begriffen bringt mir die Ergänzung keinen zusätzlichen richtigen ersten Treffer. Deshalb beschränke ich sie auf leere Listen. Wie oft die Änderung echten Besuchern hilft, weiß ich nicht.

## Was beim nächsten Push geprüft wird

Für alle 298 Eingaben prüfe ich die Vorschläge und die Vollsuche, jeweils mit und ohne Modell. Ein neuer Fehlalarm reicht aus, um den Test scheitern zu lassen. Dasselbe gilt, wenn eine vorher richtige erste Antwort verloren geht oder eine Frage ihren letzten passenden Treffer verliert. Bei der neuen Ergänzung prüfe ich zusätzlich, dass jede vorher gefüllte Liste unverändert bleibt.

Die Tests im Suchprojekt verwenden gespeicherte Vektoren. Ein Browsertest in der [archivierten Demo](README.md#suchlabor-lokal-starten) prüft außerdem, welche Links wirklich auf dem Bildschirm erscheinen. Eine korrekte Rangliste in einer JSON-Datei hätte mir wenig geholfen, wenn die Oberfläche bei schnellem Tippen die Antwort zur letzten Eingabe zeigt.

Eine Grenze sieht man bei „Switch“. In der Schlussprobe meine ich ein Netzwerkgerät. Die Wortsuche findet in meiner Angular-Notiz das Wort `switchMap`. Der Test kennt diesen Fehlalarm schon. Er wird also weiterhin grün. Wenn ich mir später nur merke, dass alle Tests bestanden haben, habe ich das eigentliche Problem vergessen.

[Suche lokal starten](README.md#suchlabor-lokal-starten) · [Freigaberegeln](final-plan.md) · [Messwerte](results/final.md) · [Quellcode](README.md#phase-10)
