# Wann hilft die Suche nach Bedeutung?

Alle Verfahren durchsuchen dieselben 113 Dokumente. Die 100 Entwicklungsanfragen sind fest. Bei 87 gibt es eine passende Antwort, bei 13 erwarte ich eine leere Liste. „Leer“ zählt nur die 87 beantwortbaren Fälle.

Ohne Filter liefert jede Vektorsuche immer Treffer. Die zweite Zeile pro Modell zeigt den Effekt eines Grenzwerts pro Fundstelle. Er wurde auf denselben 13 Negativfällen so gewählt, dass höchstens so viele Fehlalarme wie in Phase 02 vorkommen. [Wie die Messung funktioniert](../README.md#phase-03) · [Einzelwerte](semantic.json)

## Vollsuche

| Verfahren | Erste Treffer | Hit@1 | Recall@5 | MRR@5 | nDCG@5 | Leer | Fehlalarme |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | 82,8 % | 77,6 % | 0,857 | 0,787 | 6 | 1/13 |
| E5 Small ohne Filter | 56/87 | 64,4 % | 70,7 % | 0,723 | 0,675 | 0 | 13/13 |
| E5 Small ab 0,866 | 26/87 | 29,9 % | 22,9 % | 0,299 | 0,251 | 57 | 1/13 |
| EmbeddingGemma ohne Filter | 77/87 | 88,5 % | 79,8 % | 0,905 | 0,826 | 0 | 13/13 |
| EmbeddingGemma ab 0,410 | 66/87 | 75,9 % | 63,7 % | 0,772 | 0,684 | 15 | 1/13 |
| MiniLM ohne Filter | 53/87 | 60,9 % | 68,5 % | 0,691 | 0,643 | 0 | 13/13 |
| MiniLM ab 0,501 | 39/87 | 44,8 % | 42,4 % | 0,483 | 0,432 | 26 | 1/13 |

## Startseite

| Verfahren | Erste Treffer | Hit@1 | Recall@3 | MRR@3 | nDCG@3 | Leer | Fehlalarme |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | 82,8 % | 73,4 % | 0,854 | 0,768 | 6 | 1/13 |
| E5 Small ohne Filter | 56/87 | 64,4 % | 64,7 % | 0,709 | 0,648 | 0 | 13/13 |
| E5 Small ab 0,866 | 26/87 | 29,9 % | 22,9 % | 0,299 | 0,252 | 57 | 1/13 |
| EmbeddingGemma ohne Filter | 77/87 | 88,5 % | 75,1 % | 0,902 | 0,809 | 0 | 13/13 |
| EmbeddingGemma ab 0,410 | 66/87 | 75,9 % | 62,1 % | 0,772 | 0,681 | 15 | 1/13 |
| MiniLM ohne Filter | 53/87 | 60,9 % | 60,4 % | 0,676 | 0,610 | 0 | 13/13 |
| MiniLM ab 0,501 | 39/87 | 44,8 % | 40,5 % | 0,481 | 0,428 | 26 | 1/13 |

## Welche Fragen lösen die Modelle?

Anzahl passender erster Treffer ohne Filter. Die Spalte „Fragen“ gibt die Gruppengröße an.

| Gruppe | Fragen | Wortsuche | E5 Small | EmbeddingGemma | MiniLM |
| --- | ---: | ---: | ---: | ---: | ---: |
| Fachbegriffe | 17 | 17 | 16 | 17 | 14 |
| Fragen | 23 | 16 | 15 | 21 | 16 |
| Umschreibungen | 17 | 12 | 8 | 12 | 6 |
| Tippfehler | 10 | 10 | 6 | 10 | 6 |
| Deutsch und Englisch | 10 | 8 | 8 | 8 | 4 |
| Mehrdeutige Begriffe | 10 | 9 | 3 | 9 | 7 |

## Wo ändert sich der erste Treffer gegenüber der Wortsuche?

Ein Gewinn bedeutet, dass nur die Vektorsuche einen passenden ersten Treffer liefert. Ein Verlust bedeutet das Gegenteil. Die IDs verweisen auf die Zeilen der [Entwicklungsfragen](../data/dev.tsv).

| Modell | Gewinne | Verluste | Neu richtig auf Platz eins |
| --- | ---: | ---: | --- |
| E5 Small ohne Filter | 4 | 20 | dev-018, dev-037, dev-044, dev-069 |
| E5 Small mit Filter | 2 | 48 | dev-018, dev-044 |
| EmbeddingGemma ohne Filter | 12 | 7 | dev-018, dev-025, dev-028, dev-031, dev-037, dev-040, dev-044, dev-051, dev-054, dev-056, dev-069, dev-082 |
| EmbeddingGemma mit Filter | 11 | 17 | dev-018, dev-025, dev-028, dev-031, dev-040, dev-044, dev-051, dev-054, dev-056, dev-069, dev-082 |
| MiniLM ohne Filter | 6 | 25 | dev-018, dev-037, dev-040, dev-051, dev-069, dev-082 |
| MiniLM mit Filter | 6 | 39 | dev-018, dev-037, dev-040, dev-051, dev-069, dev-082 |

## Alle ersten Treffer

Ein Haken kennzeichnet einen passenden Abschnitt. Die Zahl ist die Kosinusähnlichkeit. Ein Pfeil nach unten bedeutet, dass die Schwelle den Treffer aussortiert. Bei den letzten 13 Fragen ist eine leere Liste das gewünschte Ergebnis.

| ID | Anfrage | Wortsuche | E5 Small | EmbeddingGemma | MiniLM |
| --- | --- | --- | --- | --- | --- |
| dev-001 | Random Forest | [n28](https://werzingerma.github.io/#n28) ✓ | [n28](https://werzingerma.github.io/#n28) ✓ 0,847 ↓ | [n28](https://werzingerma.github.io/#n28) ✓ 0,604 | [n28](https://werzingerma.github.io/#n28) ✓ 0,665 |
| dev-002 | Lernrate | [n41](https://werzingerma.github.io/#n41) ✓ | [migration](https://werzingerma.github.io/#migration) 0,853 ↓ | [n41](https://werzingerma.github.io/#n41) ✓ 0,564 | [osws](https://werzingerma.github.io/#osws) 0,357 ↓ |
| dev-003 | Overfitting | [n34](https://werzingerma.github.io/#n34) ✓ | [n34](https://werzingerma.github.io/#n34) ✓ 0,841 ↓ | [n34](https://werzingerma.github.io/#n34) ✓ 0,517 | [n34](https://werzingerma.github.io/#n34) ✓ 0,614 |
| dev-004 | Lineare Regression | [n26](https://werzingerma.github.io/#n26) ✓ | [n26](https://werzingerma.github.io/#n26) ✓ 0,863 ↓ | [n26](https://werzingerma.github.io/#n26) ✓ 0,630 | [n26](https://werzingerma.github.io/#n26) ✓ 0,676 |
| dev-005 | Cosinusähnlichkeit | [n16](https://werzingerma.github.io/#n16) ✓ | [n16](https://werzingerma.github.io/#n16) ✓ 0,841 ↓ | [n16](https://werzingerma.github.io/#n16) ✓ 0,446 | [n54](https://werzingerma.github.io/#n54) 0,353 ↓ |
| dev-006 | OpenTelemetry | [n93](https://werzingerma.github.io/#n93) ✓ | [n93](https://werzingerma.github.io/#n93) ✓ 0,880 | [n93](https://werzingerma.github.io/#n93) ✓ 0,627 | [n93](https://werzingerma.github.io/#n93) ✓ 0,466 ↓ |
| dev-007 | Gradient Descent | [n40](https://werzingerma.github.io/#n40) ✓ | [n40](https://werzingerma.github.io/#n40) ✓ 0,850 ↓ | [n40](https://werzingerma.github.io/#n40) ✓ 0,496 | [n40](https://werzingerma.github.io/#n40) ✓ 0,634 |
| dev-008 | Mutation Testing | [n78](https://werzingerma.github.io/#n78) ✓ | [n78](https://werzingerma.github.io/#n78) ✓ 0,863 ↓ | [n78](https://werzingerma.github.io/#n78) ✓ 0,591 | [n78](https://werzingerma.github.io/#n78) ✓ 0,680 |
| dev-009 | Quarto | [osws](https://werzingerma.github.io/#osws) ✓ | [osws](https://werzingerma.github.io/#osws) ✓ 0,828 ↓ | [osws](https://werzingerma.github.io/#osws) ✓ 0,322 ↓ | [n16](https://werzingerma.github.io/#n16) 0,300 ↓ |
| dev-010 | RAG | [n82](https://werzingerma.github.io/#n82) ✓ | [rag-lab](https://werzingerma.github.io/#rag-lab) ✓ 0,846 ↓ | [rag-lab](https://werzingerma.github.io/#rag-lab) ✓ 0,528 | [retrieval](https://werzingerma.github.io/#retrieval) ✓ 0,428 ↓ |
| dev-011 | AGENTS.md | [agents-md](https://werzingerma.github.io/#agents-md) ✓ | [agents-md](https://werzingerma.github.io/#agents-md) ✓ 0,861 ↓ | [agents-md](https://werzingerma.github.io/#agents-md) ✓ 0,507 | [agents-md](https://werzingerma.github.io/#agents-md) ✓ 0,465 ↓ |
| dev-012 | Prompt Injection | [n97](https://werzingerma.github.io/#n97) ✓ | [n97](https://werzingerma.github.io/#n97) ✓ 0,853 ↓ | [n97](https://werzingerma.github.io/#n97) ✓ 0,543 | [n97](https://werzingerma.github.io/#n97) ✓ 0,406 ↓ |
| dev-013 | Quantisierung | [n61](https://werzingerma.github.io/#n61) ✓ | [n61](https://werzingerma.github.io/#n61) ✓ 0,866 | [n61](https://werzingerma.github.io/#n61) ✓ 0,530 | [n61](https://werzingerma.github.io/#n61) ✓ 0,619 |
| dev-014 | DBSCAN | [n32](https://werzingerma.github.io/#n32) ✓ | [n32](https://werzingerma.github.io/#n32) ✓ 0,852 ↓ | [n32](https://werzingerma.github.io/#n32) ✓ 0,607 | [n32](https://werzingerma.github.io/#n32) ✓ 0,523 |
| dev-015 | Naive Bayes | [n31](https://werzingerma.github.io/#n31) ✓ | [n31](https://werzingerma.github.io/#n31) ✓ 0,842 ↓ | [n31](https://werzingerma.github.io/#n31) ✓ 0,646 | [n31](https://werzingerma.github.io/#n31) ✓ 0,600 |
| dev-016 | KV-Cache | [n63](https://werzingerma.github.io/#n63) ✓ | [n63](https://werzingerma.github.io/#n63) ✓ 0,877 | [n63](https://werzingerma.github.io/#n63) ✓ 0,593 | [n63](https://werzingerma.github.io/#n63) ✓ 0,537 |
| dev-017 | Data Leakage | [n25](https://werzingerma.github.io/#n25) ✓ | [n25](https://werzingerma.github.io/#n25) ✓ 0,845 ↓ | [n25](https://werzingerma.github.io/#n25) ✓ 0,480 | [n25](https://werzingerma.github.io/#n25) ✓ 0,509 |
| dev-018 | Warum ist mein Modell nur auf den Trainingsdaten gut? | [n57](https://werzingerma.github.io/#n57) | [n34](https://werzingerma.github.io/#n34) ✓ 0,878 | [n34](https://werzingerma.github.io/#n34) ✓ 0,517 | [n34](https://werzingerma.github.io/#n34) ✓ 0,735 |
| dev-019 | Wie viel Speicher braucht ein lokales Modell? | [n61](https://werzingerma.github.io/#n61) ✓ | [n60](https://werzingerma.github.io/#n60) ✓ 0,892 | [n60](https://werzingerma.github.io/#n60) ✓ 0,617 | [n60](https://werzingerma.github.io/#n60) ✓ 0,721 |
| dev-020 | Wie verhindere ich doppelte Importe? | [evals](https://werzingerma.github.io/#evals) ✓ | [n75](https://werzingerma.github.io/#n75) ✓ 0,847 ↓ | [n75](https://werzingerma.github.io/#n75) ✓ 0,511 | [evals](https://werzingerma.github.io/#evals) ✓ 0,478 ↓ |
| dev-021 | Was passiert, wenn zwei Nutzer gleichzeitig speichern? | [n3](https://werzingerma.github.io/#n3) ✓ | [n2](https://werzingerma.github.io/#n2) 0,861 ↓ | [n3](https://werzingerma.github.io/#n3) ✓ 0,447 | [n2](https://werzingerma.github.io/#n2) 0,510 |
| dev-022 | Warum sind meine Testergebnisse zu gut? | – | [n19](https://werzingerma.github.io/#n19) 0,861 ↓ | [n19](https://werzingerma.github.io/#n19) 0,394 ↓ | [plattform](https://werzingerma.github.io/#plattform) 0,537 |
| dev-023 | Wo bleibt die Antwortzeit? | [tracing](https://werzingerma.github.io/#tracing) ✓ | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,906 | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,590 | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,673 |
| dev-024 | Wie kann ein Filter mit 99 Prozent Genauigkeit unbrauchbar sein? | [n36](https://werzingerma.github.io/#n36) ✓ | [n36](https://werzingerma.github.io/#n36) ✓ 0,850 ↓ | [n36](https://werzingerma.github.io/#n36) ✓ 0,549 | [n36](https://werzingerma.github.io/#n36) ✓ 0,729 |
| dev-025 | Wie teste ich eine Suche ohne Sprachmodell? | [llm-bench](https://werzingerma.github.io/#llm-bench) | [llm-bench](https://werzingerma.github.io/#llm-bench) 0,858 ↓ | [rag-lab](https://werzingerma.github.io/#rag-lab) ✓ 0,543 | [llm-bench](https://werzingerma.github.io/#llm-bench) 0,617 |
| dev-026 | Wann nehme ich RAG und wann Fine-Tuning? | [n55](https://werzingerma.github.io/#n55) ✓ | [n55](https://werzingerma.github.io/#n55) ✓ 0,895 | [n55](https://werzingerma.github.io/#n55) ✓ 0,591 | [retrieval](https://werzingerma.github.io/#retrieval) 0,520 |
| dev-027 | Was bedeutet E17 bei Nord und Süd? | [mandanten](https://werzingerma.github.io/#mandanten) ✓ | [schema](https://werzingerma.github.io/#schema) 0,879 | [rag-lab](https://werzingerma.github.io/#rag-lab) ✓ 0,512 | [rag-lab](https://werzingerma.github.io/#rag-lab) ✓ 0,475 ↓ |
| dev-028 | Wie finde ich Namen vor dem Aufruf eines Sprachmodells? | [tools](https://werzingerma.github.io/#tools) | [tools](https://werzingerma.github.io/#tools) 0,846 ↓ | [pii](https://werzingerma.github.io/#pii) ✓ 0,458 | [llm-bench](https://werzingerma.github.io/#llm-bench) 0,523 |
| dev-029 | Warum ist eine gültige JSON-Antwort manchmal falsch? | [schema](https://werzingerma.github.io/#schema) ✓ | [n66](https://werzingerma.github.io/#n66) ✓ 0,882 | [schema](https://werzingerma.github.io/#schema) ✓ 0,603 | [n66](https://werzingerma.github.io/#n66) ✓ 0,675 |
| dev-030 | Wie vergleiche ich lokale LLMs auf meinem Rechner? | [llm-bench](https://werzingerma.github.io/#llm-bench) ✓ | [llm-bench](https://werzingerma.github.io/#llm-bench) ✓ 0,898 | [llm-bench](https://werzingerma.github.io/#llm-bench) ✓ 0,704 | [llm-bench](https://werzingerma.github.io/#llm-bench) ✓ 0,687 |
| dev-031 | Was sagt der Median bei einem Ausreißer aus? | – | [migration](https://werzingerma.github.io/#migration) 0,833 ↓ | [n19](https://werzingerma.github.io/#n19) ✓ 0,424 | [n15](https://werzingerma.github.io/#n15) 0,395 ↓ |
| dev-032 | Welche Tests brauche ich vor einer API-Migration? | [migration](https://werzingerma.github.io/#migration) ✓ | [migration](https://werzingerma.github.io/#migration) ✓ 0,874 | [migration](https://werzingerma.github.io/#migration) ✓ 0,633 | [migration](https://werzingerma.github.io/#migration) ✓ 0,634 |
| dev-033 | Wie erkenne ich eine Geste ohne vollständige Bilder? | [gesten](https://werzingerma.github.io/#gesten) ✓ | [gesten](https://werzingerma.github.io/#gesten) ✓ 0,879 | [n82](https://werzingerma.github.io/#n82) 0,361 ↓ | [gesten](https://werzingerma.github.io/#gesten) ✓ 0,664 |
| dev-034 | Wie viele Tokens passen noch in den Prompt? | [n50](https://werzingerma.github.io/#n50) ✓ | [n60](https://werzingerma.github.io/#n60) 0,852 ↓ | [n50](https://werzingerma.github.io/#n50) ✓ 0,531 | [osws](https://werzingerma.github.io/#osws) 0,548 |
| dev-035 | Warum findet die Suche die Anleitung des falschen Kunden? | [rag-lab](https://werzingerma.github.io/#rag-lab) ✓ | [mandanten](https://werzingerma.github.io/#mandanten) ✓ 0,874 | [mandanten](https://werzingerma.github.io/#mandanten) ✓ 0,465 | [mandanten](https://werzingerma.github.io/#mandanten) ✓ 0,546 |
| dev-036 | Wie erstelle ich aus einem Notebook ein PDF und eine Word-Datei? | [osws](https://werzingerma.github.io/#osws) ✓ | [osws](https://werzingerma.github.io/#osws) ✓ 0,869 | [osws](https://werzingerma.github.io/#osws) ✓ 0,560 | [osws](https://werzingerma.github.io/#osws) ✓ 0,634 |
| dev-037 | Was passiert beim Training, wenn die Schrittweite zu groß ist? | [n45](https://werzingerma.github.io/#n45) | [n41](https://werzingerma.github.io/#n41) ✓ 0,855 ↓ | [n41](https://werzingerma.github.io/#n41) ✓ 0,404 ↓ | [n41](https://werzingerma.github.io/#n41) ✓ 0,633 |
| dev-038 | Was passiert, wenn der Modellaufruf zu lange dauert? | [n94](https://werzingerma.github.io/#n94) ✓ | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,873 | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,637 | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,678 |
| dev-039 | Was ist der Unterschied zwischen einem Mock und einem Stub? | [n77](https://werzingerma.github.io/#n77) ✓ | [n77](https://werzingerma.github.io/#n77) ✓ 0,813 ↓ | [n77](https://werzingerma.github.io/#n77) ✓ 0,595 | [n77](https://werzingerma.github.io/#n77) ✓ 0,440 ↓ |
| dev-040 | Warum ändert sich die Antwort bei höherer Temperatur? | – | [migration](https://werzingerma.github.io/#migration) 0,839 ↓ | [n52](https://werzingerma.github.io/#n52) ✓ 0,412 | [n52](https://werzingerma.github.io/#n52) ✓ 0,506 |
| dev-041 | Mein Modell lernt auswendig | [n34](https://werzingerma.github.io/#n34) ✓ | [n57](https://werzingerma.github.io/#n57) 0,854 ↓ | [n53](https://werzingerma.github.io/#n53) 0,468 | [n53](https://werzingerma.github.io/#n53) 0,549 |
| dev-042 | Die richtige Anleitung liegt erst an vierter Stelle | [retrieval](https://werzingerma.github.io/#retrieval) ✓ | [n12](https://werzingerma.github.io/#n12) 0,855 ↓ | [n81](https://werzingerma.github.io/#n81) ✓ 0,434 | [agents-md](https://werzingerma.github.io/#agents-md) 0,600 |
| dev-043 | Beide klicken auf Speichern und ein Kommentar verschwindet | [n3](https://werzingerma.github.io/#n3) ✓ | [n3](https://werzingerma.github.io/#n3) ✓ 0,867 | [n3](https://werzingerma.github.io/#n3) ✓ 0,390 ↓ | [kontext](https://werzingerma.github.io/#kontext) 0,607 |
| dev-044 | Zwei Programme benutzen denselben Fehlercode | [n14](https://werzingerma.github.io/#n14) | [mandanten](https://werzingerma.github.io/#mandanten) ✓ 0,880 | [mandanten](https://werzingerma.github.io/#mandanten) ✓ 0,524 | [n14](https://werzingerma.github.io/#n14) 0,624 |
| dev-045 | Einen Text als Liste von Zahlen darstellen | [n51](https://werzingerma.github.io/#n51) ✓ | [osws](https://werzingerma.github.io/#osws) 0,861 ↓ | [osws](https://werzingerma.github.io/#osws) 0,452 | [osws](https://werzingerma.github.io/#osws) 0,554 |
| dev-046 | Eine Gerade durch Messpunkte legen | [n26](https://werzingerma.github.io/#n26) ✓ | [n26](https://werzingerma.github.io/#n26) ✓ 0,883 | [n26](https://werzingerma.github.io/#n26) ✓ 0,497 | [n32](https://werzingerma.github.io/#n32) 0,571 |
| dev-047 | Kontaktdaten durch Platzhalter ersetzen | [pii](https://werzingerma.github.io/#pii) ✓ | [pii](https://werzingerma.github.io/#pii) ✓ 0,861 ↓ | [pii](https://werzingerma.github.io/#pii) ✓ 0,444 | [n87](https://werzingerma.github.io/#n87) 0,422 ↓ |
| dev-048 | Unbeschriftete Daten in Gruppen aufteilen | [n32](https://werzingerma.github.io/#n32) ✓ | [migration](https://werzingerma.github.io/#migration) 0,840 ↓ | [n32](https://werzingerma.github.io/#n32) ✓ 0,400 ↓ | [n32](https://werzingerma.github.io/#n32) ✓ 0,510 |
| dev-049 | Meine Gewichte springen immer über das Minimum | [n41](https://werzingerma.github.io/#n41) ✓ | [n44](https://werzingerma.github.io/#n44) 0,857 ↓ | [n19](https://werzingerma.github.io/#n19) 0,363 ↓ | [n44](https://werzingerma.github.io/#n44) 0,508 |
| dev-050 | Die Datenbank ist fertig, der Suchindex noch alt | [evals](https://werzingerma.github.io/#evals) ✓ | [evals](https://werzingerma.github.io/#evals) ✓ 0,872 | [n9](https://werzingerma.github.io/#n9) 0,481 | [n10](https://werzingerma.github.io/#n10) ✓ 0,670 |
| dev-051 | Ein langes Handbuch in kleinere Abschnitte zerlegen | [vektoren](https://werzingerma.github.io/#vektoren) | [tools](https://werzingerma.github.io/#tools) 0,850 ↓ | [n68](https://werzingerma.github.io/#n68) ✓ 0,486 | [n68](https://werzingerma.github.io/#n68) ✓ 0,722 |
| dev-052 | Einen Fehler nach dem Wechsel des Kontos nachstellen | [kontext](https://werzingerma.github.io/#kontext) ✓ | [kontext](https://werzingerma.github.io/#kontext) ✓ 0,886 | [mandanten](https://werzingerma.github.io/#mandanten) ✓ 0,499 | [kontext](https://werzingerma.github.io/#kontext) ✓ 0,569 |
| dev-053 | Eine Kamera meldet nur Änderungen der Helligkeit | [gesten](https://werzingerma.github.io/#gesten) ✓ | [gesten](https://werzingerma.github.io/#gesten) ✓ 0,855 ↓ | [gesten](https://werzingerma.github.io/#gesten) ✓ 0,391 ↓ | [gesten](https://werzingerma.github.io/#gesten) ✓ 0,546 |
| dev-054 | Ich möchte eine frühere Trainingsrunde exakt nachvollziehen | – | [n29](https://werzingerma.github.io/#n29) 0,871 | [n91](https://werzingerma.github.io/#n91) ✓ 0,413 | [n46](https://werzingerma.github.io/#n46) 0,624 |
| dev-055 | Der erste Durchlauf ist viel langsamer | [pii](https://werzingerma.github.io/#pii) | [agents-md](https://werzingerma.github.io/#agents-md) 0,862 ↓ | [n86](https://werzingerma.github.io/#n86) 0,437 | [n41](https://werzingerma.github.io/#n41) 0,511 |
| dev-056 | Der Assistent behauptet fertig zu sein, aber die Änderung fehlt | – | [agents-md](https://werzingerma.github.io/#agents-md) 0,858 ↓ | [evals](https://werzingerma.github.io/#evals) ✓ 0,462 | [agents-md](https://werzingerma.github.io/#agents-md) 0,471 ↓ |
| dev-057 | Alten und neuen Dienst mit der gleichen Anfrage füttern | [migration](https://werzingerma.github.io/#migration) ✓ | [migration](https://werzingerma.github.io/#migration) ✓ 0,878 | [migration](https://werzingerma.github.io/#migration) ✓ 0,483 | [migration](https://werzingerma.github.io/#migration) ✓ 0,402 ↓ |
| dev-058 | Randm Forest | [n28](https://werzingerma.github.io/#n28) ✓ | [n28](https://werzingerma.github.io/#n28) ✓ 0,831 ↓ | [n28](https://werzingerma.github.io/#n28) ✓ 0,378 ↓ | [n28](https://werzingerma.github.io/#n28) ✓ 0,585 |
| dev-059 | Lernarte | [n41](https://werzingerma.github.io/#n41) ✓ | [migration](https://werzingerma.github.io/#migration) 0,828 ↓ | [n41](https://werzingerma.github.io/#n41) ✓ 0,309 ↓ | [osws](https://werzingerma.github.io/#osws) 0,441 ↓ |
| dev-060 | Overfiting | [n34](https://werzingerma.github.io/#n34) ✓ | [n34](https://werzingerma.github.io/#n34) ✓ 0,826 ↓ | [n34](https://werzingerma.github.io/#n34) ✓ 0,455 | [n34](https://werzingerma.github.io/#n34) ✓ 0,566 |
| dev-061 | Quantiesierung | [n61](https://werzingerma.github.io/#n61) ✓ | [n54](https://werzingerma.github.io/#n54) 0,830 ↓ | [n61](https://werzingerma.github.io/#n61) ✓ 0,441 | [n61](https://werzingerma.github.io/#n61) ✓ 0,561 |
| dev-062 | Kreuzvalidirung | [n25](https://werzingerma.github.io/#n25) ✓ | [n25](https://werzingerma.github.io/#n25) ✓ 0,841 ↓ | [n25](https://werzingerma.github.io/#n25) ✓ 0,425 | [schema](https://werzingerma.github.io/#schema) 0,447 ↓ |
| dev-063 | Embeddigns | [n51](https://werzingerma.github.io/#n51) ✓ | [migration](https://werzingerma.github.io/#migration) 0,816 ↓ | [n51](https://werzingerma.github.io/#n51) ✓ 0,420 | [n51](https://werzingerma.github.io/#n51) ✓ 0,478 ↓ |
| dev-064 | OpenTelemtry | [n93](https://werzingerma.github.io/#n93) ✓ | [n93](https://werzingerma.github.io/#n93) ✓ 0,855 ↓ | [n93](https://werzingerma.github.io/#n93) ✓ 0,469 | [n93](https://werzingerma.github.io/#n93) ✓ 0,438 ↓ |
| dev-065 | Mandantentrenung | [n95](https://werzingerma.github.io/#n95) ✓ | [n95](https://werzingerma.github.io/#n95) ✓ 0,837 ↓ | [n95](https://werzingerma.github.io/#n95) ✓ 0,399 ↓ | [n87](https://werzingerma.github.io/#n87) 0,415 ↓ |
| dev-066 | Regresion | [n27](https://werzingerma.github.io/#n27) ✓ | [migration](https://werzingerma.github.io/#migration) 0,829 ↓ | [n26](https://werzingerma.github.io/#n26) ✓ 0,291 ↓ | [n36](https://werzingerma.github.io/#n36) 0,330 ↓ |
| dev-067 | Backpropogation | [n40](https://werzingerma.github.io/#n40) ✓ | [n40](https://werzingerma.github.io/#n40) ✓ 0,853 ↓ | [n40](https://werzingerma.github.io/#n40) ✓ 0,545 | [n40](https://werzingerma.github.io/#n40) ✓ 0,457 ↓ |
| dev-068 | Machine Learning mit unbalanced classes | [n36](https://werzingerma.github.io/#n36) ✓ | [n29](https://werzingerma.github.io/#n29) 0,859 ↓ | [n34](https://werzingerma.github.io/#n34) 0,450 | [n34](https://werzingerma.github.io/#n34) 0,569 |
| dev-069 | Learning Rate zu hoch | – | [n41](https://werzingerma.github.io/#n41) ✓ 0,865 ↓ | [n41](https://werzingerma.github.io/#n41) ✓ 0,574 | [n41](https://werzingerma.github.io/#n41) ✓ 0,703 |
| dev-070 | Feature Engineering für Tickets | [n24](https://werzingerma.github.io/#n24) ✓ | [n24](https://werzingerma.github.io/#n24) ✓ 0,881 | [n24](https://werzingerma.github.io/#n24) ✓ 0,589 | [n23](https://werzingerma.github.io/#n23) 0,511 |
| dev-071 | LLM lokal benchmarken | [llm-bench](https://werzingerma.github.io/#llm-bench) ✓ | [llm-bench](https://werzingerma.github.io/#llm-bench) ✓ 0,844 ↓ | [llm-bench](https://werzingerma.github.io/#llm-bench) ✓ 0,634 | [llm-bench](https://werzingerma.github.io/#llm-bench) ✓ 0,554 |
| dev-072 | Warum brauche ich einen Holdout beim Testing? | [n80](https://werzingerma.github.io/#n80) ✓ | [n80](https://werzingerma.github.io/#n80) ✓ 0,866 | [n80](https://werzingerma.github.io/#n80) ✓ 0,543 | [agents-md](https://werzingerma.github.io/#agents-md) 0,546 |
| dev-073 | JSON Schema für Quellen prüfen | [n66](https://werzingerma.github.io/#n66) ✓ | [n66](https://werzingerma.github.io/#n66) ✓ 0,913 | [n66](https://werzingerma.github.io/#n66) ✓ 0,704 | [n66](https://werzingerma.github.io/#n66) ✓ 0,753 |
| dev-074 | Retrieval mit Keyword Search und Embeddings | [vektoren](https://werzingerma.github.io/#vektoren) | [n51](https://werzingerma.github.io/#n51) 0,860 ↓ | [n51](https://werzingerma.github.io/#n51) 0,566 | [n68](https://werzingerma.github.io/#n68) 0,573 |
| dev-075 | Wie funktioniert Early Stopping beim Training? | [n44](https://werzingerma.github.io/#n44) ✓ | [n44](https://werzingerma.github.io/#n44) ✓ 0,889 | [n44](https://werzingerma.github.io/#n44) ✓ 0,657 | [n53](https://werzingerma.github.io/#n53) 0,620 |
| dev-076 | Timeout beim Model Call | [n94](https://werzingerma.github.io/#n94) ✓ | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,873 | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,610 | [tracing](https://werzingerma.github.io/#tracing) ✓ 0,721 |
| dev-077 | Vektoren mit weniger Embedding Dimensions speichern | [vektoren](https://werzingerma.github.io/#vektoren) ✓ | [vektoren](https://werzingerma.github.io/#vektoren) ✓ 0,881 | [vektoren](https://werzingerma.github.io/#vektoren) ✓ 0,595 | [n16](https://werzingerma.github.io/#n16) 0,647 |
| dev-078 | Index | [n69](https://werzingerma.github.io/#n69) ✓ | [n9](https://werzingerma.github.io/#n9) ✓ 0,861 ↓ | [n9](https://werzingerma.github.io/#n9) ✓ 0,409 ↓ | [vektoren](https://werzingerma.github.io/#vektoren) 0,497 ↓ |
| dev-079 | Cache | [n63](https://werzingerma.github.io/#n63) ✓ | [n15](https://werzingerma.github.io/#n15) 0,829 ↓ | [kontext](https://werzingerma.github.io/#kontext) ✓ 0,442 | [retrieval](https://werzingerma.github.io/#retrieval) 0,378 ↓ |
| dev-080 | Gradient | [n43](https://werzingerma.github.io/#n43) ✓ | [n40](https://werzingerma.github.io/#n40) ✓ 0,844 ↓ | [n21](https://werzingerma.github.io/#n21) ✓ 0,506 | [n21](https://werzingerma.github.io/#n21) ✓ 0,463 ↓ |
| dev-081 | Speicher | [n2](https://werzingerma.github.io/#n2) ✓ | [migration](https://werzingerma.github.io/#migration) 0,843 ↓ | [n2](https://werzingerma.github.io/#n2) ✓ 0,414 | [n61](https://werzingerma.github.io/#n61) 0,515 |
| dev-082 | Agenten | [n14](https://werzingerma.github.io/#n14) | [agents-md](https://werzingerma.github.io/#agents-md) 0,837 ↓ | [n73](https://werzingerma.github.io/#n73) ✓ 0,454 | [tools](https://werzingerma.github.io/#tools) ✓ 0,561 |
| dev-083 | Precision | [n36](https://werzingerma.github.io/#n36) ✓ | [migration](https://werzingerma.github.io/#migration) 0,849 ↓ | [n36](https://werzingerma.github.io/#n36) ✓ 0,382 ↓ | [n36](https://werzingerma.github.io/#n36) ✓ 0,484 ↓ |
| dev-084 | Regression | [n27](https://werzingerma.github.io/#n27) ✓ | [migration](https://werzingerma.github.io/#migration) 0,866 | [n26](https://werzingerma.github.io/#n26) ✓ 0,481 | [n26](https://werzingerma.github.io/#n26) ✓ 0,576 |
| dev-085 | Kontext | [n50](https://werzingerma.github.io/#n50) ✓ | [n65](https://werzingerma.github.io/#n65) ✓ 0,854 ↓ | [n65](https://werzingerma.github.io/#n65) ✓ 0,455 | [n50](https://werzingerma.github.io/#n50) ✓ 0,617 |
| dev-086 | Suche | [n67](https://werzingerma.github.io/#n67) ✓ | [migration](https://werzingerma.github.io/#migration) 0,874 | [tools](https://werzingerma.github.io/#tools) 0,401 ↓ | [retrieval](https://werzingerma.github.io/#retrieval) ✓ 0,468 ↓ |
| dev-087 | E17 | [n67](https://werzingerma.github.io/#n67) ✓ | [schema](https://werzingerma.github.io/#schema) 0,843 ↓ | [n67](https://werzingerma.github.io/#n67) ✓ 0,474 | [rag-lab](https://werzingerma.github.io/#rag-lab) ✓ 0,542 |
| dev-088 | Wie viele Urlaubstage habe ich noch? | – | [migration](https://werzingerma.github.io/#migration) 0,834 ↓ | [evals](https://werzingerma.github.io/#evals) 0,271 ↓ | [n86](https://werzingerma.github.io/#n86) 0,384 ↓ |
| dev-089 | Wie backe ich Sauerteigbrot? | – | [schema](https://werzingerma.github.io/#schema) 0,818 ↓ | [n98](https://werzingerma.github.io/#n98) 0,173 ↓ | [n52](https://werzingerma.github.io/#n52) 0,308 ↓ |
| dev-090 | PDF bearbeiten | – | [osws](https://werzingerma.github.io/#osws) 0,866 | [osws](https://werzingerma.github.io/#osws) 0,357 ↓ | [osws](https://werzingerma.github.io/#osws) 0,566 |
| dev-091 | Wie programmiere ich einen Schachcomputer in Java? | – | [n87](https://werzingerma.github.io/#n87) 0,830 ↓ | [n87](https://werzingerma.github.io/#n87) 0,273 ↓ | [n12](https://werzingerma.github.io/#n12) 0,310 ↓ |
| dev-092 | Preise für die Lizenz von Exportsystem Nord | – | [migration](https://werzingerma.github.io/#migration) 0,834 ↓ | [migration](https://werzingerma.github.io/#migration) 0,369 ↓ | [migration](https://werzingerma.github.io/#migration) 0,501 ↓ |
| dev-093 | Support Telefonnummer | [pii](https://werzingerma.github.io/#pii) | [rag-lab](https://werzingerma.github.io/#rag-lab) 0,859 ↓ | [rag-lab](https://werzingerma.github.io/#rag-lab) 0,358 ↓ | [pii](https://werzingerma.github.io/#pii) 0,418 ↓ |
| dev-094 | Angular Material | – | [migration](https://werzingerma.github.io/#migration) 0,821 ↓ | [n8](https://werzingerma.github.io/#n8) 0,410 ↓ | [n8](https://werzingerma.github.io/#n8) 0,479 ↓ |
| dev-095 | Python installieren | – | [tools](https://werzingerma.github.io/#tools) 0,858 ↓ | [tools](https://werzingerma.github.io/#tools) 0,357 ↓ | [tools](https://werzingerma.github.io/#tools) 0,427 ↓ |
| dev-096 | PostgreSQL auf FreeBSD installieren | – | [migration](https://werzingerma.github.io/#migration) 0,828 ↓ | [n11](https://werzingerma.github.io/#n11) 0,276 ↓ | [n11](https://werzingerma.github.io/#n11) 0,367 ↓ |
| dev-097 | Welche Grafikkarte soll ich heute kaufen? | – | [n58](https://werzingerma.github.io/#n58) 0,866 ↓ | [n58](https://werzingerma.github.io/#n58) 0,380 ↓ | [n58](https://werzingerma.github.io/#n58) 0,403 ↓ |
| dev-098 | GitHub Rechnung als PDF herunterladen | – | [n65](https://werzingerma.github.io/#n65) 0,860 ↓ | [osws](https://werzingerma.github.io/#osws) 0,421 | [plattform](https://werzingerma.github.io/#plattform) 0,455 ↓ |
| dev-099 | Wie kündige ich mein Abo beim Fitnessstudio? | – | [mandanten](https://werzingerma.github.io/#mandanten) 0,817 ↓ | [tools](https://werzingerma.github.io/#tools) 0,201 ↓ | [n44](https://werzingerma.github.io/#n44) 0,468 ↓ |
| dev-100 | Wetter morgen in Berlin | – | [migration](https://werzingerma.github.io/#migration) 0,797 ↓ | [n19](https://werzingerma.github.io/#n19) 0,171 ↓ | [n85](https://werzingerma.github.io/#n85) 0,330 ↓ |
