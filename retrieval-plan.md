# Phase 09 · Vor dem Vergleich

Die vier Lücken aus Phase 08 sind bekannte Fälle. Bei drei davon steht das Ziel in der ungefilterten Vektorliste auf Platz eins, beim Pronomen auf Platz 15. Die Suche überspringt Kennungen wie F1. Bei Autoencoder und Bewerter bleibt der Wert unter 0,422.

Meine Hauptfrage ist, ob eine zusätzliche Wortsuche mit einem [kleinen Wörterbuch](data/expansion.json) mehr beantwortbare Fragen unter den ersten fünf Treffern abdeckt. Die ursprüngliche Liste hat Vorrang. Ich ergänze freie Plätze mit der umformulierten Frage. Ich schaue außerdem auf richtige erste Treffer, Fehlalarme bei unbeantwortbaren Fragen, mittleren Recall und MRR. Ich behalte die Schwelle 0,422 und die Regeln für Kennungen im Ausgangssystem bei.

| Lauf | Was gegenüber dem bisherigen Fallback anders ist |
| --- | --- |
| Wörterbuch | Eine weitere Schreibweise beim Wortvergleich |
| Kurz | 48 statt 96 Tokens, 8 statt 16 Tokens Überlappung |
| Ohne Überlappung | 96 Tokens, kein gemeinsamer Rand |
| RRF | Wort- und Vektorliste immer über Kehrwerte der Ränge zusammenführen, Konstante 60. Kennungen und leere Anfragen bleiben ausgenommen |
| Kombiniert | Wörterbuch, kurze Abschnitte und RRF |
| Niedrige Schwelle | Nur die Schwelle auf 0,350 senken, als Gegenversuch |

Ich messe ab dem fertigen Fragevektor in Node, mit aufgewärmten Indizes. Dazu zähle ich Modellanfragen und Bytes der Dokumentvektoren. So kann ich unterscheiden, ob ein Verfahren für die Sortierung länger braucht oder häufiger ein Modell anfordern würde.

Die 100 Entwicklungsfragen, die 50 Fragen aus Phase 07 und die 30 aus Phase 08 sind Regressionstests. [30 weitere Fragen](data/transfer.tsv) prüfen gezielt Fachbegriffe, längere Umschreibungen und sechs Fälle ohne Antwort. Ich habe sie gemeinsam mit dem Wörterbuch entworfen. Sie begünstigen deshalb einige der Erweiterungen und sind kein unabhängiger Test mit Nutzerdaten. Ich lege Fragen und Varianten vor dem Auswerten fest. Die normale Suche bleibt während des Versuchs unverändert.
