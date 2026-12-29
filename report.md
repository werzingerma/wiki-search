# Was bringt ein Sprachmodell in meiner Wiki-Suche?

Für die Suche in meinem damaligen Wiki habe ich erst ein Wörterbuch gebaut und später ein Modell mit 330 MB eingebunden. Bei 50 zurückgelegten Fragen wollte ich wissen, wie oft ich mir den Download hätte sparen können.

[Suchlabor lokal starten](README.md#suchlabor-lokal-starten) · `preview.html#wiki-search`

## Ein Wort zu viel

„Mein Modell lernt auswendig“ war für mich eine ziemlich gute Beschreibung von Overfitting. Meine erste Suche fand dazu keinen einzigen Artikel. Als ich „Mein“ gelöscht habe, stand die richtige Notiz ganz oben.

Der Grund war eine Zeile in der Konfiguration von MiniSearch. Mit `combineWith: 'AND'` musste jedes Wort irgendwo im Dokument vorkommen. Eine Suche nach einem Titel funktionierte damit erstaunlich gut. Sobald ich eine ganze Frage eingegeben habe, konnte ein einziges Füllwort alles kaputtmachen.

Ich wollte wissen, wie oft mir das passiert. Also habe ich die Suche aus der Website herausgezogen und die 113 durchsuchbaren Texte als festen Stand gespeichert. Die Startseite und die Vollsuche musste ich getrennt nachbauen. Auf der Startseite hat der Titel mehr Gewicht und es werden nur drei Vorschläge angezeigt. Zum Abgleich habe ich 100 Fragen in beide Felder eingetragen und die Reihenfolge der Ergebnisse im Browser mit der im Skript verglichen. Alle 200 Listen stimmten überein.

## Woran erkenne ich eine gute Antwort?

Für „Dropout“ hätte ich einfach den Artikel mit diesem Titel als richtig markieren können. Bei „Tests“ passen gleich mehrere Notizen. Und bei „Wie lange ist mein Paket unterwegs?“ wäre mir eine leere Liste am liebsten.

Ich habe deshalb vor dem Vergleich pro Frage aufgeschrieben, welche Abschnitte ich selbst öffnen würde. Drei Punkte gebe ich für eine direkte Antwort, zwei für eine brauchbare Alternative und einen für Hintergrundwissen. Ab zwei Punkten zählt der Treffer. Wie viel diese Unterscheidung ausmacht, habe ich erst beim Auswerten gemerkt.

Von 150 selbst formulierten Anfragen habe ich 100 für die Entwicklung benutzt. Mit denen konnte ich die Suche so oft ändern, wie ich wollte. Die anderen 50 lagen von Anfang an im öffentlichen Repository. Vor ihrer ersten Auswertung habe ich den [Versuchsplan und die Prüfsummen](evaluation-plan.md) festgehalten. So lässt sich später prüfen, mit welchem Code, welchen Texten und welchen Schwellen ich gerechnet habe.

## Was schon die Wortsuche schafft

Zuerst habe ich häufige Füllwörter entfernt. Bei „ohne“, „kein“ und „nicht“ bin ich vorsichtiger. Wenn ich eine Suche ohne Sprachmodell bauen möchte, ist „ohne“ ziemlich wichtig.

Dann kamen Tippfehler, Wortstämme und ein kleines Wörterbuch dazu. „Learning Rate“, „Schrittweite“ und „Lernrate“ landen damit beim selben Begriff. Bei kurzen technischen Kennungen wäre mir so eine großzügige Suche zu riskant. Aus `E18` soll kein Treffer für `E17` werden.

Den größten Unterschied machte die Frage, wie viele Begriffe wirklich vorkommen müssen. Von drei Suchbegriffen dürfen jetzt zwei reichen, wenn sie nah genug beieinanderstehen. Ein Treffer im Titel wiegt mehr als einer im Fließtext. Das hilft bei ganzen Sätzen. Es erklärt aber auch einen Fehler aus dem Abschlusstest. Bei „SQL Server Lizenzkosten“ genügen der Suche bereits „SQL“ und „Server“. Ausgerechnet das Wort, auf das es ankommt, fehlt.

## Ein Modell findet immer einen Nachbarn

Für die zweite Suche zerlege ich längere Artikel in überlappende Abschnitte. Das Modell berechnet für jeden Abschnitt eine Liste von Zahlen, einen Vektor. Bei einer Frage muss ich dann nur noch den Vektor der Frage berechnen. Für jeden Artikel zählt der Abschnitt mit der höchsten Kosinusähnlichkeit.

Ich habe E5 Small, MiniLM und EmbeddingGemma ausprobiert. Auf den Entwicklungsfragen lag Gemma ohne Filter bei 77 von 87 beantwortbaren Fragen richtig. Bei allen 13 Fragen ohne Antwort hat es ebenfalls etwas vorgeschlagen. Auch der unpassendste Satz hat irgendwo einen nächsten Nachbarn.

Die Schwelle dafür lässt sich im [lokalen Suchlabor](README.md#suchlabor-lokal-starten) verschieben. Ein Beispiel, bei dem ich mit dem Regler allein nicht weiterkomme, ist die Temperatur beim Sampling. Der passende Artikel erreicht 0,412. Eine Frage nach einer GitHub-Rechnung landet mit 0,421 beim Projekt über wissenschaftliche Berichte. Schließe ich die falsche Antwort aus, ist die richtige schon weg.

## Wann ich die zweite Suche überhaupt brauche

Ich habe zuerst die Platzierungen beider Listen mit Reciprocal Rank Fusion kombiniert. Im zweiten Versuch habe ich die Punktzahlen unterschiedlich gewichtet. Die dritte Idee war ein Fallback. Dabei schaue ich zuerst, ob der beste Worttreffer alle aufbereiteten Begriffe enthält. Wenn etwas fehlt oder die Liste leer ist, frage ich das Modell. Die akzeptierten Modelltreffer kommen nach vorne. Die übrigen Worttreffer füllen freie Plätze auf.

Auf den 100 Entwicklungsfragen kam der Fallback mit Gemma ab 0,422 auf 77 richtige erste Treffer. Die Kombination mit 75 Prozent Wortgewicht erreichte genauso viele. Dafür brauchte sie bei 98 Fragen einen Modellvektor, der Fallback nur bei 39. Das war der Grund, den Fallback im Wiki auszuprobieren.

Auf GitHub Pages läuft dafür ein Web Worker. Während ich tippe, sehe ich direkt die Worttreffer. Nach 350 Millisekunden ohne neue Eingabe darf der Worker rechnen. Wenn ich inzwischen etwas anderes suche, muss die alte Antwort verworfen werden.

Beim ersten Test hat die Suche funktioniert, beim zweiten Start fing der große Download wieder an. Im Browser-Cache lagen der Tokenizer und die kleine Datei mit dem Modellaufbau. Die Datei mit den Gewichten fehlte. Seitdem speichere ich sie in vier Teilen und prüfe nach dem Zusammensetzen die Prüfsumme. Im Browsertest lade ich die Seite neu und zähle mit, ob noch einmal eine Anfrage für die Modelldateien rausgeht.

## Der erste Lauf mit den 50 Abschlussfragen

43 Fragen haben mindestens eine passende Antwort. Bei sieben sollte die Liste leer bleiben. Für die Vollsuche habe ich jeweils die ersten fünf Plätze ausgewertet. Für die beiden Zeilen mit Modell gilt dieselbe Schwelle von 0,422.

| Verfahren | Platz 1 richtig | Fehlalarme | Modell nötig |
| --- | ---: | ---: | ---: |
| Ursprünglich | 11/43 | 0/7 | 0/50 |
| Wortsuche | 29/43 | 2/7 | 0/50 |
| Nur Gemma | 29/43 | 1/7 | 50/50 |
| Fallback | 32/43 | 3/7 | 31/50 |

Die erste Suche hat keinen Fehlalarm. Sie bleibt aber auch bei 31 der 43 beantwortbaren Fragen komplett leer. Alle acht reinen Fachbegriffe findet sie schon auf Platz eins. Von den zwölf ausformulierten Fragen schafft sie dort keine einzige.

Beim Wechsel von der Wortsuche zum Fallback kommen **vier richtige erste Treffer dazu und einer geht verloren**. Den Unterschied sehe ich auch weiter unten in der Liste. Bei der Wortsuche fehlt für zwölf Fragen eine passende Antwort unter den ersten fünf. Beim Fallback passiert das noch siebenmal.

<!-- holdout -->

## Warum mir zwei einzelne Fragen mehr sagen als die Summe

**„Eine zweite Maskierung soll denselben Text zurückgeben“**

Die Wortsuche findet mein Projekt zur Erkennung personenbezogener Daten. Das passt zum Thema, also hatte ich dafür einen Punkt vergeben. Gesucht ist aber eine Eigenschaft, die ich testen kann. Wenn ich denselben Text zweimal maskiere, soll sich beim zweiten Mal nichts mehr ändern.

```python
einmal = maskieren(text)
assert maskieren(einmal) == einmal
```

Diese Eigenschaft heißt Idempotenz. Die Notiz zu [Property-based Testing](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#79-e-property-based-testing-und-fuzzing) beginnt genau mit diesem Beispiel. In der Wortsuche fehlt sie unter den ersten fünf Treffern. Mit Gemma steht sie auf Platz eins. Hätte ich jeden thematisch verwandten Artikel als richtig gezählt, wäre mir diese Verbesserung entgangen.

**„Wie unterscheide ich ein festes Programm von einem Agenten?“**

Hier hätte ich die erste Antwort behalten sollen. Die Wortsuche liefert genau einen Treffer, [Workflow oder Agent](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#72-i-workflow-oder-agent). Er deckt drei der vier Begriffe ab. Das löst den Fallback aus. Jetzt steht ein Artikel über die Dokumentation von Agentenwerkzeugen vorne. Die richtige Antwort ist noch da, aber erst auf Platz drei.

Bei der Frage nach der nächsten Angular-Version passiert etwas anderes. Die Wortsuche lässt die Liste leer. Der Artikel über Secrets im Frontend erreicht mit Gemma rund 0,440 und kommt damit durch den Filter. Das ist der zusätzliche Fehlalarm. Die beiden anderen, zu SQL-Lizenzkosten und zur Zweifaktoranmeldung auf GitHub, stammen schon aus der Wortsuche.

## Hätten 13 Modellanfragen gereicht?

Eine der vorher festgelegten Varianten fragt Gemma nur dann, wenn die Wortsuche gar nichts findet. Sie braucht dafür 13 statt 31 Modellanfragen. Am Ende stehen ebenfalls 32 richtige erste Treffer und drei Fehlalarme in der Tabelle.

Die beiden Fragen von eben erklären den Gleichstand. Die vorsichtigere Variante lässt die falsche Antwort zur Maskierung stehen. Dafür behält sie die richtige Antwort zum Agenten. Beim Blick auf alle fünf Plätze hat der bisherige Fallback einen kleinen Vorsprung. Sein mittlerer Recall liegt bei 72,9 Prozent, bei der Variante für leere Listen sind es 70,6 Prozent.

Die 31 Modellanfragen sind übrigens keine 31 Downloads. Schon für die erste eigene Frage mit Modell können rund 330 MB anfallen. Wer nur nach „Dropout“ sucht, hätte davon wenig. Die Wortsuche bleibt deshalb direkt verfügbar und die semantische Suche lässt sich bei Bedarf einschalten.

## Was ich aus dem Versuch mitnehme

Auf den Entwicklungsfragen stand beim Fallback in 77 von 87 Fällen eine passende Antwort oben, also in 88,5 Prozent. Auf den Abschlussfragen sind es 32 von 43, also 74,4 Prozent. Der Vorsprung gegenüber der Wortsuche ist auch im zweiten Satz zu sehen. Wie groß er bei echten Besuchern wäre, weiß ich damit noch nicht.

Die Fragen und die Bewertungen kommen beide von mir. Außerdem reicht bei sieben unbeantwortbaren Fragen schon ein weiterer Fehlalarm für einen Unterschied von gut 14 Prozentpunkten. Ich lasse die Regeln nach diesem Lauf unverändert. Sonst würde ich jetzt anfangen, meine Suche auf die Abschlussfragen abzustimmen.

Als Nächstes würde ich anderen Leuten eine konkrete Aufgabe geben und sie selbst formulieren lassen, wonach sie suchen. Gerade beim Beispiel mit dem Agenten interessiert mich, ob jemand den richtigen dritten Treffer noch öffnet oder vorher die Frage umschreibt.

[Alle 50 Fragen und Ergebnisse](results/holdout.md) · [Quellcode und Anleitung](README.md#phase-07) · [Suche lokal starten](README.md#suchlabor-lokal-starten)
