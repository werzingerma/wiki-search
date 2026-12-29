# Warum findet die Suche „F1“, aber keinen „F1-Score“?

In meiner Notiz zur Klassifikation steht ein Absatz über Precision, Recall und F1. Suche ich nach „F1“, finde ich ihn sofort. Hänge ich „-Score“ an, geht die Suche leer aus. Ich wollte wissen, wo der Artikel verloren geht.

[Suchlabor lokal starten](README.md#suchlabor-lokal-starten) · `preview.html#kandidaten`

## Zwei Wörter und eine Sonderregel

Beim [letzten Versuch](reranking.md) habe ich die ersten fünf Treffer von einem zweiten Modell sortieren lassen. Bei vier Fragen fehlte die passende Seite schon in dieser Liste. „F1-Score“ war eine davon. Den Fehler kann ich sogar ohne Modell nachstellen.

Meine Wortsuche zerlegt den Ausdruck am Bindestrich. Bei zwei Suchbegriffen müssen beide im Artikel vorkommen. In [Klassifikation und ungleiche Klassen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#36-i-klassifikation-und-ungleiche-klassen) steht „F1 verbindet beide“. Das Wort „Score“ fehlt. Damit ist der Artikel raus.

Eigentlich würde jetzt die Vektorsuche einspringen. Ich habe dafür aber eine Ausnahme eingebaut. Enthält ein Begriff Buchstaben und Ziffern, behandle ich ihn wie eine Kennung. Das fand ich bei Fehlercodes sinnvoll. Wer nach E18 sucht, dem möchte ich keine Anleitung für E17 geben. Aus Sicht dieser Regel sieht F1 genauso aus wie E18.

## Eine zweite Schreibweise ausprobieren

Ich habe die Regel für Kennungen beibehalten und eine kleine Liste mit alternativen Schreibweisen angelegt. Bei „F1-Score“ probiere ich zusätzlich „F1“, bei „kNN“ die Schreibweise „k-NN“. Bei „Faltungsnetz“ suche ich zusätzlich nach „CNN“. Diese Erweiterung der Suchanfrage heißt Query Expansion.

Dabei ist mir die Reihenfolge wichtig. Zuerst behalte ich die bisherigen Treffer. Nur wenn noch Platz unter den ersten fünf ist, ergänze ich die Ergebnisse der zweiten Wortsuche. Ist ein Artikel schon dabei, überspringe ich ihn. Das hat eine einfache Konsequenz. Wenn vorher ein falscher Artikel ganz oben stand, steht er auch hinterher noch dort.

Im Versuch lässt sich für jede Frage nachsehen, was die Wortsuche liefert und was nach der Filterung von der Vektorsuche übrig bleibt. Für die vier Fragen vom Anfang habe ich mir außerdem den Rang des passenden Artikels vor dem Filtern ausgeben lassen. Diese Kontrollrechnung mache ich auch dann, wenn die normale Suche das Modell überspringt.

<!-- candidates -->

## Drei andere Gründe für eine Lücke

**Das Bild mit dem Flaschenhals.** Ich suche nach einem Netz, das ein Bild erst stark verkleinert und daraus wieder ein Bild erzeugt. Das Wort [Autoencoder](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#48-d-autoencoder-und-diffusionsmodelle) fällt mir gerade nicht ein. Der richtige Artikel steht in der Vektorsuche ganz oben. Seine Ähnlichkeit von 0,370 liegt allerdings unter meiner Schwelle von 0,422.

Meine Suche teilt jeden Artikel in Abschnitte auf. Ein Abschnitt enthält bis zu 96 Tokens aus dem Text, die letzten 16 stehen auch am Anfang des nächsten Abschnitts. Der Titel kommt jeweils dazu. Ich vergleiche die Frage mit jedem Abschnitt und behalte pro Artikel den besten Wert. Mit 48 Tokens und acht Tokens Überlappung erreicht der Autoencoder 0,439. Der Treffer kommt durch.

**Der Bewerter, der die erste Antwort bevorzugt.** Für diese Frage ist der kürzere Ausschnitt sogar schlechter. Mit 96 Tokens und ohne Überlappung rutscht der [Artikel zum LLM als Bewerter](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#83-e-llm-as-a-judge-und-menschliche-bewertung) dagegen von 0,41679 auf 0,42278 und damit knapp über die Grenze. Wenn ich eine Überlappung entferne, beginnt der zweite Abschnitt an einer anderen Stelle. Dadurch liest das Modell eine andere Kombination von Sätzen. An der Frage hat sich nichts geändert.

**Das Pronomen.** In meiner [Notiz zu Attention](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#47-i-attention-und-transformer) steht der Satz „Das Konto ist gesperrt, weil es inaktiv war“. Ich suche danach, wie sich ein Pronomen auf das richtige Wort bezieht. Bei den ursprünglichen Abschnitten landet die Notiz mit 0,187 auf Platz 15. Selbst ohne Schwelle würde ich sie unter den ersten fünf verfehlen. Keine der sieben Varianten löst diesen Fall.

## Wenn zwei Listen unterschiedliche Favoriten haben

Die bisherige Suche stellt die zugelassenen Vektortreffer vor die Worttreffer, wenn sie das Modell überhaupt aufruft. Bei Reciprocal Rank Fusion, kurz RRF, kann ein Artikel aus beiden Listen Punkte sammeln. Ich gebe dem ersten Platz jeweils 1/61, dem zweiten 1/62 und so weiter. Die 60 im Nenner habe ich aus meinem früheren Suchvergleich übernommen.

Steht ein Artikel zweimal auf Platz zwei, bekommt er zusammen 2/62. Ein anderer Artikel, der nur in einer Liste vorkommt und dort gewinnt, hat 1/61. So kann ein Artikel nach vorne rücken, der in keiner der beiden Suchen auf Platz eins war.

Dafür muss ich meistens beide Listen berechnen. Bei den 100 Entwicklungsfragen steigt die Zahl der Modellanfragen von 39 auf 98. In beiden Fällen finde ich bei 83 von 87 beantwortbaren Fragen mindestens einen passenden Artikel. Die Zusammenführung alleine hilft mir bei den vier Lücken aus Phase 08 auch nicht weiter.

## Was kostet eine großzügigere Suche?

In der Tabelle zähle ich jede Frage einmal, sobald mindestens ein passender Artikel unter den ersten fünf steht. Rechts stehen die 30 neuen Fragen. Sechs davon haben keine Antwort im Wiki, also kann ich höchstens 24 Treffer erzielen.

| Variante | Phase 08 | Neue Fragen |
| --- | ---: | ---: |
| Bisher | 20/24 | 14/24 |
| Wörterbuch | 21/24 | 19/24 |
| Kurze Abschnitte | 21/24 | 13/24 |
| Ohne Überlappung | 21/24 | 13/24 |
| RRF | 20/24 | 13/24 |
| Wörterbuch, kurze Abschnitte und RRF | 22/24 | 18/24 |
| Schwelle 0,350 | 22/24 | 16/24 |

Die neuen Fragen habe ich zusammen mit dem Wörterbuch geschrieben. Darin kommen unter anderem „kNN“, „E2E Test“ und „Faltungsnetz“ vor. Der Sprung von 14 auf 19 zeigt mir, dass diese Einträge funktionieren. Bei den 100 Entwicklungsfragen und den 50 Fragen aus Phase 07 bringt das Wörterbuch keinen zusätzlichen Fall in die ersten fünf.

Was wäre, wenn ich einfach die Schwelle senke? Mit 0,350 finde ich sowohl das Bild als auch den Bewerter. Suche ich dann nach „GitHub Rechnung als PDF herunterladen“, steht plötzlich mein Projekt über das Erstellen eines wissenschaftlichen Berichts auf Platz eins. Darin geht es zwar um PDFs, aber wo die Rechnung liegt, erfahre ich dort nicht. Bei den 13 Entwicklungsfragen ohne Antwort steigt die Zahl solcher Fehlalarme von einem auf sieben.

## Wie viel Arbeit steckt in einem zusätzlichen Treffer?

Bei 113 Artikeln wächst der Index durch die kürzeren Abschnitte von 481 auf 920 Vektoren. Ein Vektor hat 768 Zahlen mit je vier Bytes. Allein die Dokumentvektoren belegen damit rund 2,83 statt 1,48 MB. Ohne Überlappung reichen 424 Vektoren und 1,30 MB.

Ich habe jede Variante nach einer Aufwärmrunde siebenmal über alle 210 Fragen laufen lassen. Auf meinem Rechner dauerte die Suche mit fertigem Fragevektor im Median 1,08 ms, mit den kurzen Abschnitten 2,01 ms. Das Erzeugen des Fragevektors fehlt in dieser Zeit. Gerade bei RRF würde ich diesen Schritt viel häufiger bezahlen.

Für die nächste Änderung an meiner Suche würde ich mit den Schreibweisen anfangen. Die kann ich gezielt testen, ohne alle 113 Artikel neu einzubetten. Vorher fehlt mir noch eine Gegenprobe mit Fragen, die jemand unabhängig vom Wörterbuch formuliert hat. Die Suche oben auf dieser Seite läuft deshalb weiter mit dem bisherigen Index.

[Alle Messungen](results/retrieval.md) · [Wörterbuch](data/expansion.json) · [Versuchsplan](retrieval-plan.md) · [Lokal ausprobieren](README.md#phase-09)
