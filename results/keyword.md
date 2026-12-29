# Was ändert sich durch die klassische Wortsuche?

Jede Zeile baut auf der vorherigen auf. Alle Stufen sehen dieselben 113 Dokumente und 100 Entwicklungsanfragen. „Leer“ zählt beantwortbare Anfragen ohne Treffer. Die [Auswertung](../README.md#auswertung) erklärt die Messwerte.

## Vollsuche

| Stufe | Erste Treffer | Hit@1 | Recall@5 | MRR@5 | nDCG@5 | Leer | Fehlalarme |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Phase 01 | 34/87 | 39,1 % | 33,0 % | 0,397 | 0,343 | 51 | 2/13 |
| Normalisierung und Stoppwörter | 38/87 | 43,7 % | 35,8 % | 0,443 | 0,378 | 47 | 2/13 |
| Tippfehler | 49/87 | 56,3 % | 47,9 % | 0,569 | 0,500 | 35 | 2/13 |
| Wortstämme | 54/87 | 62,1 % | 52,3 % | 0,630 | 0,550 | 28 | 2/13 |
| Synonyme | 55/87 | 63,2 % | 53,4 % | 0,642 | 0,562 | 27 | 2/13 |
| Gewichtung und Teiltreffer | 72/87 | 82,8 % | 77,6 % | 0,857 | 0,787 | 6 | 1/13 |

Die folgenden Änderungen beziehen sich jeweils auf die vorige Zeile. Die IDs sind im [Fragenkatalog](../data/dev.tsv) nachzulesen.

| Stufe | Neu richtig auf Platz eins | Nicht mehr richtig auf Platz eins | Neue Fehlalarme | Behobene Fehlalarme |
| --- | --- | --- | --- | --- |
| Normalisierung und Stoppwörter | dev-038, dev-041, dev-072, dev-075 | – | – | – |
| Tippfehler | dev-005, dev-058, dev-059, dev-060, dev-061, dev-062, dev-063, dev-064, dev-065, dev-066, dev-067 | – | – | – |
| Wortstämme | dev-019, dev-032, dev-045, dev-049, dev-070 | – | – | – |
| Synonyme | dev-068 | – | – | – |
| Gewichtung und Teiltreffer | dev-020, dev-021, dev-024, dev-026, dev-029, dev-034, dev-035, dev-039, dev-042, dev-043, dev-046, dev-047, dev-048, dev-057, dev-071, dev-076, dev-077 | – | – | dev-090 |

## Startseite

| Stufe | Erste Treffer | Hit@1 | Recall@3 | MRR@3 | nDCG@3 | Leer | Fehlalarme |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Phase 01 | 34/87 | 39,1 % | 31,0 % | 0,397 | 0,337 | 51 | 2/13 |
| Normalisierung und Stoppwörter | 38/87 | 43,7 % | 33,9 % | 0,443 | 0,372 | 47 | 2/13 |
| Tippfehler | 49/87 | 56,3 % | 46,0 % | 0,569 | 0,494 | 35 | 2/13 |
| Wortstämme | 55/87 | 63,2 % | 50,5 % | 0,636 | 0,544 | 28 | 2/13 |
| Synonyme | 56/87 | 64,4 % | 51,6 % | 0,648 | 0,556 | 27 | 2/13 |
| Gewichtung und Teiltreffer | 72/87 | 82,8 % | 73,4 % | 0,854 | 0,768 | 6 | 1/13 |

Die folgenden Änderungen beziehen sich jeweils auf die vorige Zeile. Die IDs sind im [Fragenkatalog](../data/dev.tsv) nachzulesen.

| Stufe | Neu richtig auf Platz eins | Nicht mehr richtig auf Platz eins | Neue Fehlalarme | Behobene Fehlalarme |
| --- | --- | --- | --- | --- |
| Normalisierung und Stoppwörter | dev-038, dev-041, dev-072, dev-075 | – | – | – |
| Tippfehler | dev-005, dev-058, dev-059, dev-060, dev-061, dev-062, dev-063, dev-064, dev-065, dev-066, dev-067 | – | – | – |
| Wortstämme | dev-019, dev-032, dev-045, dev-049, dev-070, dev-082 | – | – | – |
| Synonyme | dev-068 | – | – | – |
| Gewichtung und Teiltreffer | dev-020, dev-021, dev-024, dev-026, dev-029, dev-034, dev-035, dev-039, dev-042, dev-043, dev-046, dev-047, dev-048, dev-057, dev-071, dev-076, dev-077 | dev-082 | – | dev-090 |

## Welche Anfragen profitieren?

Die Zahlen zählen passende erste Treffer in der Vollsuche. Für Fragen ohne Antwort stehen die Fehlalarme in den Tabellen oben.

| Gruppe | Anzahl | Phase 01 | Phase 02 |
| --- | ---: | ---: | ---: |
| Fachbegriffe | 17 | 16 | 17 |
| Fragen | 23 | 5 | 16 |
| Umschreibungen | 17 | 3 | 12 |
| Tippfehler | 10 | 0 | 10 |
| Deutsch und Englisch | 10 | 1 | 8 |
| Mehrdeutige Begriffe | 10 | 9 | 9 |

## Einzelvergleich der Vollsuche

Die Links zeigen auf den jeweiligen ersten Treffer im Wiki. Der Rang gibt die erste passende Position unter den ersten fünf Treffern an. Alle Stufen und beide Ansichten stehen in den [Ranglisten](keyword.json).

| ID | Anfrage | Bisher | Neuer erster Treffer | Vorher | Nachher |
| --- | --- | --- | --- | --- | --- |
| dev-001 | Random Forest | [n28](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#28-i-entscheidungsbaum-und-random-forest) | [n28](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#28-i-entscheidungsbaum-und-random-forest) | Rang 1 | Rang 1 |
| dev-002 | Lernrate | [n41](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#41-i-learning-rate-warm-up-und-schedules) | [n41](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#41-i-learning-rate-warm-up-und-schedules) | Rang 1 | Rang 1 |
| dev-003 | Overfitting | [n34](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance) | [n34](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance) | Rang 1 | Rang 1 |
| dev-004 | Lineare Regression | [n26](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#26-i-lineare-regression-und-fehlermaße) | [n26](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#26-i-lineare-regression-und-fehlermaße) | Rang 1 | Rang 1 |
| dev-005 | Cosinusähnlichkeit | – | [n16](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/02.md#16-i-vektoren-skalarprodukt-und-kosinusähnlichkeit) | leer | Rang 1 |
| dev-006 | OpenTelemetry | [n93](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#93-i-observability-und-opentelemetry) | [n93](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#93-i-observability-und-opentelemetry) | Rang 1 | Rang 1 |
| dev-007 | Gradient Descent | [n40](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#40-i-backpropagation-und-gradient-descent) | [n40](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#40-i-backpropagation-und-gradient-descent) | Rang 1 | Rang 1 |
| dev-008 | Mutation Testing | [n78](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#78-e-mutation-testing) | [n78](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#78-e-mutation-testing) | Rang 1 | Rang 1 |
| dev-009 | Quarto | [osws](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/osws.md) | [osws](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/osws.md) | Rang 1 | Rang 1 |
| dev-010 | RAG | [n82](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#82-e-rag-antwortqualität) | [n82](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#82-e-rag-antwortqualität) | Rang 1 | Rang 1 |
| dev-011 | AGENTS.md | [agents-md](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/agents-md.md) | [agents-md](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/agents-md.md) | Rang 1 | Rang 1 |
| dev-012 | Prompt Injection | [n97](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#97-e-prompt-injection-und-werkzeugrechte) | [n97](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#97-e-prompt-injection-und-werkzeugrechte) | Rang 1 | Rang 1 |
| dev-013 | Quantisierung | [n61](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#61-d-quantisierung-und-dateiformate) | [n61](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#61-d-quantisierung-und-dateiformate) | Rang 1 | Rang 1 |
| dev-014 | DBSCAN | [n32](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#32-i-k-means-und-dbscan) | [n32](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#32-i-k-means-und-dbscan) | Rang 1 | Rang 1 |
| dev-015 | Naive Bayes | [n31](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#31-d-naive-bayes) | [n31](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#31-d-naive-bayes) | Rang 1 | Rang 1 |
| dev-016 | KV-Cache | [n63](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#63-e-kv-cache-batching-und-streaming) | [n63](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#63-e-kv-cache-batching-und-streaming) | Rang 1 | Rang 1 |
| dev-017 | Data Leakage | [n25](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#25-e-splits-cross-validation-und-data-leakage) | [n25](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#25-e-splits-cross-validation-und-data-leakage) | Rang 1 | Rang 1 |
| dev-018 | Warum ist mein Modell nur auf den Trainingsdaten gut? | – | [n57](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#57-d-kleine-modelle-und-knowledge-distillation) | leer | verfehlt |
| dev-019 | Wie viel Speicher braucht ein lokales Modell? | – | [n61](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#61-d-quantisierung-und-dateiformate) | leer | Rang 1 |
| dev-020 | Wie verhindere ich doppelte Importe? | – | [evals](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/evals.md) | leer | Rang 1 |
| dev-021 | Was passiert, wenn zwei Nutzer gleichzeitig speichern? | – | [n3](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#3-e-nebenläufigkeit-und-race-conditions) | leer | Rang 1 |
| dev-022 | Warum sind meine Testergebnisse zu gut? | – | – | leer | leer |
| dev-023 | Wo bleibt die Antwortzeit? | [tracing](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tracing.md) | [tracing](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tracing.md) | Rang 1 | Rang 1 |
| dev-024 | Wie kann ein Filter mit 99 Prozent Genauigkeit unbrauchbar sein? | – | [n36](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#36-i-klassifikation-und-ungleiche-klassen) | leer | Rang 1 |
| dev-025 | Wie teste ich eine Suche ohne Sprachmodell? | [tools](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md) | [llm-bench](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#64-l-lokale-sprachmodelle-im-support-vergleichen) | verfehlt | Rang 3 |
| dev-026 | Wann nehme ich RAG und wann Fine-Tuning? | – | [n55](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#55-d-prompting-rag-oder-fine-tuning) | leer | Rang 1 |
| dev-027 | Was bedeutet E17 bei Nord und Süd? | [rag-lab](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#70-l-supportsuche-und-retrieval-bei-rag) | [mandanten](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/mandanten.md) | Rang 1 | Rang 1 |
| dev-028 | Wie finde ich Namen vor dem Aufruf eines Sprachmodells? | – | [tools](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md) | leer | Rang 2 |
| dev-029 | Warum ist eine gültige JSON-Antwort manchmal falsch? | – | [schema](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/schema.md) | leer | Rang 1 |
| dev-030 | Wie vergleiche ich lokale LLMs auf meinem Rechner? | [llm-bench](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#64-l-lokale-sprachmodelle-im-support-vergleichen) | [llm-bench](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#64-l-lokale-sprachmodelle-im-support-vergleichen) | Rang 1 | Rang 1 |
| dev-031 | Was sagt der Median bei einem Ausreißer aus? | – | – | leer | leer |
| dev-032 | Welche Tests brauche ich vor einer API-Migration? | – | [migration](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/migration.md) | leer | Rang 1 |
| dev-033 | Wie erkenne ich eine Geste ohne vollständige Bilder? | [gesten](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#49-p-event-cameras-und-spiking-neural-networks) | [gesten](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#49-p-event-cameras-und-spiking-neural-networks) | Rang 1 | Rang 1 |
| dev-034 | Wie viele Tokens passen noch in den Prompt? | – | [n50](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#50-i-tokenisierung-und-kontextfenster) | leer | Rang 1 |
| dev-035 | Warum findet die Suche die Anleitung des falschen Kunden? | – | [rag-lab](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#70-l-supportsuche-und-retrieval-bei-rag) | leer | Rang 1 |
| dev-036 | Wie erstelle ich aus einem Notebook ein PDF und eine Word-Datei? | [osws](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/osws.md) | [osws](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/osws.md) | Rang 1 | Rang 1 |
| dev-037 | Was passiert beim Training, wenn die Schrittweite zu groß ist? | – | [n45](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#45-i-cnns-und-bildverarbeitung) | leer | Rang 2 |
| dev-038 | Was passiert, wenn der Modellaufruf zu lange dauert? | – | [n94](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#94-e-timeouts-retries-rate-limits-und-fallbacks) | leer | Rang 1 |
| dev-039 | Was ist der Unterschied zwischen einem Mock und einem Stub? | – | [n77](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#77-d-test-doubles-snapshots-und-nichtdeterminismus) | leer | Rang 1 |
| dev-040 | Warum ändert sich die Antwort bei höherer Temperatur? | – | – | leer | leer |
| dev-041 | Mein Modell lernt auswendig | – | [n34](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance) | leer | Rang 1 |
| dev-042 | Die richtige Anleitung liegt erst an vierter Stelle | – | [retrieval](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/retrieval.md) | leer | Rang 1 |
| dev-043 | Beide klicken auf Speichern und ein Kommentar verschwindet | – | [n3](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#3-e-nebenläufigkeit-und-race-conditions) | leer | Rang 1 |
| dev-044 | Zwei Programme benutzen denselben Fehlercode | – | [n14](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#14-e-coding-agenten-und-code-review) | leer | Rang 2 |
| dev-045 | Einen Text als Liste von Zahlen darstellen | – | [n51](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#51-i-embeddings-und-semantische-nähe) | leer | Rang 1 |
| dev-046 | Eine Gerade durch Messpunkte legen | – | [n26](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#26-i-lineare-regression-und-fehlermaße) | leer | Rang 1 |
| dev-047 | Kontaktdaten durch Platzhalter ersetzen | – | [pii](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) | leer | Rang 1 |
| dev-048 | Unbeschriftete Daten in Gruppen aufteilen | – | [n32](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#32-i-k-means-und-dbscan) | leer | Rang 1 |
| dev-049 | Meine Gewichte springen immer über das Minimum | – | [n41](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#41-i-learning-rate-warm-up-und-schedules) | leer | Rang 1 |
| dev-050 | Die Datenbank ist fertig, der Suchindex noch alt | [evals](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/evals.md) | [evals](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/evals.md) | Rang 1 | Rang 1 |
| dev-051 | Ein langes Handbuch in kleinere Abschnitte zerlegen | – | [vektoren](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/vektoren.md) | leer | Rang 4 |
| dev-052 | Einen Fehler nach dem Wechsel des Kontos nachstellen | [kontext](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/kontext.md) | [kontext](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/kontext.md) | Rang 1 | Rang 1 |
| dev-053 | Eine Kamera meldet nur Änderungen der Helligkeit | [gesten](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#49-p-event-cameras-und-spiking-neural-networks) | [gesten](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#49-p-event-cameras-und-spiking-neural-networks) | Rang 1 | Rang 1 |
| dev-054 | Ich möchte eine frühere Trainingsrunde exakt nachvollziehen | – | – | leer | leer |
| dev-055 | Der erste Durchlauf ist viel langsamer | – | [pii](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) | leer | verfehlt |
| dev-056 | Der Assistent behauptet fertig zu sein, aber die Änderung fehlt | – | – | leer | leer |
| dev-057 | Alten und neuen Dienst mit der gleichen Anfrage füttern | – | [migration](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/migration.md) | leer | Rang 1 |
| dev-058 | Randm Forest | – | [n28](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#28-i-entscheidungsbaum-und-random-forest) | leer | Rang 1 |
| dev-059 | Lernarte | – | [n41](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#41-i-learning-rate-warm-up-und-schedules) | leer | Rang 1 |
| dev-060 | Overfiting | – | [n34](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance) | leer | Rang 1 |
| dev-061 | Quantiesierung | – | [n61](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#61-d-quantisierung-und-dateiformate) | leer | Rang 1 |
| dev-062 | Kreuzvalidirung | – | [n25](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#25-e-splits-cross-validation-und-data-leakage) | leer | Rang 1 |
| dev-063 | Embeddigns | – | [n51](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#51-i-embeddings-und-semantische-nähe) | leer | Rang 1 |
| dev-064 | OpenTelemtry | – | [n93](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#93-i-observability-und-opentelemetry) | leer | Rang 1 |
| dev-065 | Mandantentrenung | – | [n95](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#95-d-authentifizierung-autorisierung-und-mandantentrennung) | leer | Rang 1 |
| dev-066 | Regresion | – | [n27](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#27-i-logistische-regression) | leer | Rang 1 |
| dev-067 | Backpropogation | – | [n40](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#40-i-backpropagation-und-gradient-descent) | leer | Rang 1 |
| dev-068 | Machine Learning mit unbalanced classes | – | [n36](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#36-i-klassifikation-und-ungleiche-klassen) | leer | Rang 1 |
| dev-069 | Learning Rate zu hoch | – | – | leer | leer |
| dev-070 | Feature Engineering für Tickets | – | [n24](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#24-d-datenqualität-und-feature-engineering) | leer | Rang 1 |
| dev-071 | LLM lokal benchmarken | – | [llm-bench](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#64-l-lokale-sprachmodelle-im-support-vergleichen) | leer | Rang 1 |
| dev-072 | Warum brauche ich einen Holdout beim Testing? | – | [n80](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#80-d-golden-sets-holdout-und-regressions-evals) | leer | Rang 1 |
| dev-073 | JSON Schema für Quellen prüfen | [schema](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/schema.md) | [n66](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#66-e-strukturierte-ausgaben-und-schema-prüfung) | Rang 1 | Rang 1 |
| dev-074 | Retrieval mit Keyword Search und Embeddings | – | [vektoren](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/vektoren.md) | leer | verfehlt |
| dev-075 | Wie funktioniert Early Stopping beim Training? | – | [n44](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#44-e-dropout-weight-decay-und-early-stopping) | leer | Rang 1 |
| dev-076 | Timeout beim Model Call | – | [n94](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#94-e-timeouts-retries-rate-limits-und-fallbacks) | leer | Rang 1 |
| dev-077 | Vektoren mit weniger Embedding Dimensions speichern | – | [vektoren](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/vektoren.md) | leer | Rang 1 |
| dev-078 | Index | [n69](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#69-e-vektordatenbanken-und-indexierung) | [n69](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#69-e-vektordatenbanken-und-indexierung) | Rang 1 | Rang 1 |
| dev-079 | Cache | [n63](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#63-e-kv-cache-batching-und-streaming) | [n63](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#63-e-kv-cache-batching-und-streaming) | Rang 1 | Rang 1 |
| dev-080 | Gradient | [n21](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/02.md#21-i-ableitung-gradient-und-kettenregel) | [n43](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#43-d-initialisierung-und-stabile-gradienten) | Rang 1 | Rang 1 |
| dev-081 | Speicher | [n2](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#2-d-speicher-prozesse-und-threads) | [n2](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#2-d-speicher-prozesse-und-threads) | Rang 1 | Rang 1 |
| dev-082 | Agenten | [n14](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#14-e-coding-agenten-und-code-review) | [n14](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#14-e-coding-agenten-und-code-review) | Rang 2 | Rang 2 |
| dev-083 | Precision | [n36](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#36-i-klassifikation-und-ungleiche-klassen) | [n36](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#36-i-klassifikation-und-ungleiche-klassen) | Rang 1 | Rang 1 |
| dev-084 | Regression | [n27](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#27-i-logistische-regression) | [n27](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#27-i-logistische-regression) | Rang 1 | Rang 1 |
| dev-085 | Kontext | [n50](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#50-i-tokenisierung-und-kontextfenster) | [n50](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#50-i-tokenisierung-und-kontextfenster) | Rang 1 | Rang 1 |
| dev-086 | Suche | [n67](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#67-i-volltextsuche-vektoren-und-hybride-suche) | [n67](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#67-i-volltextsuche-vektoren-und-hybride-suche) | Rang 1 | Rang 1 |
| dev-087 | E17 | [n67](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#67-i-volltextsuche-vektoren-und-hybride-suche) | [n67](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#67-i-volltextsuche-vektoren-und-hybride-suche) | Rang 1 | Rang 1 |
| dev-088 | Wie viele Urlaubstage habe ich noch? | – | – | korrekt leer | korrekt leer |
| dev-089 | Wie backe ich Sauerteigbrot? | – | – | korrekt leer | korrekt leer |
| dev-090 | PDF bearbeiten | [tools](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md) | – | Fehlalarm | korrekt leer |
| dev-091 | Wie programmiere ich einen Schachcomputer in Java? | – | – | korrekt leer | korrekt leer |
| dev-092 | Preise für die Lizenz von Exportsystem Nord | – | – | korrekt leer | korrekt leer |
| dev-093 | Support Telefonnummer | [pii](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) | [pii](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) | Fehlalarm | Fehlalarm |
| dev-094 | Angular Material | – | – | korrekt leer | korrekt leer |
| dev-095 | Python installieren | – | – | korrekt leer | korrekt leer |
| dev-096 | PostgreSQL auf FreeBSD installieren | – | – | korrekt leer | korrekt leer |
| dev-097 | Welche Grafikkarte soll ich heute kaufen? | – | – | korrekt leer | korrekt leer |
| dev-098 | GitHub Rechnung als PDF herunterladen | – | – | korrekt leer | korrekt leer |
| dev-099 | Wie kündige ich mein Abo beim Fitnessstudio? | – | – | korrekt leer | korrekt leer |
| dev-100 | Wetter morgen in Berlin | – | – | korrekt leer | korrekt leer |
