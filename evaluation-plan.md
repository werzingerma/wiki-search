# Abschlussvergleich der Wiki-Suche

Stand vor der Auswertung ist [a6d6000](https://github.com/werzingerma/wiki-search/tree/a6d6000cb513f37c340d74c4a38a521cb2723447). Die [Prüfsummen](data/freeze.json) binden die 113 Dokumente, die beiden Fragensätze, die Implementierungen, die Modellversionen und die Schwellen aus Phase 04 an diesen Stand.

## Was ich prüfen will

Hilft der im Wiki verfügbare Fallback mit EmbeddingGemma bei neuen Formulierungen gegenüber der Wortsuche aus Phase 02? Für diese Frage zählt zuerst der richtige erste Treffer in der Vollsuche. Ich zähle getrennt, wie oft eine richtige Antwort dazukommt oder verloren geht. Bei den Fragen ohne Antwort zähle ich jeden nicht leeren Vorschlag als Fehlalarm. Beides bleibt getrennt, auch wenn ein Verfahren bei einer der beiden Zahlen besser abschneidet.

Die voreingestellte Wortsuche und der optionale Fallback haben dieselben Regeln wie im Portfolio. Für Gemma gilt 0,422. Der Fallback greift bei leerer Liste oder unvollständigem erstem Worttreffer, mit der bisherigen Ausnahme für Kennungen. Für die reine Modellliste im Hauptvergleich gilt ebenfalls 0,422. Ich vergleiche die ersten fünf Plätze in der Vollsuche und die drei Vorschläge auf der Startseite. Ein Relevanzurteil ab 2 zählt. Weitere Messwerte sind Recall, MRR, nDCG und die Zahl der nötigen Modellanfragen.

## Was ich zusätzlich mitlaufen lasse

Die ursprüngliche Suche, alle fünf Stufen der Wortsuche und alle drei Modelle laufen auf derselben Aufteilung. Pro Modell messe ich die reine Rangliste ohne Filter, mit der Phase-03-Schwelle und mit der strengeren Phase-04-Schwelle. Alle sechs Kombinationen aus Phase 04 laufen mit beiden bereits festgelegten Schwellen. Die zusätzlichen Varianten dienen dem Vergleich. Ich wähle auf den 50 Fragen kein neues Verfahren aus und passe weder Bewertungen noch Regeln noch Schwellen an.

Die Fragen stehen seit Phase 01 öffentlich im Repository. Reserviert heißt hier, dass sie für die Entwicklung nicht ausgewertet wurden. Sie stammen aus demselben Wiki und vom selben Autor. Das ist kein unabhängiger Nutzertest. Nach dem ersten Lauf kann ich die 50 Fälle als Regressionstest wiederholen. Für eine neue unabhängige Messung brauche ich neue Fragen.
