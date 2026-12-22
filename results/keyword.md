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
| dev-001 | Random Forest | [n28](https://werzingerma.github.io/#n28) | [n28](https://werzingerma.github.io/#n28) | Rang 1 | Rang 1 |
| dev-002 | Lernrate | [n41](https://werzingerma.github.io/#n41) | [n41](https://werzingerma.github.io/#n41) | Rang 1 | Rang 1 |
| dev-003 | Overfitting | [n34](https://werzingerma.github.io/#n34) | [n34](https://werzingerma.github.io/#n34) | Rang 1 | Rang 1 |
| dev-004 | Lineare Regression | [n26](https://werzingerma.github.io/#n26) | [n26](https://werzingerma.github.io/#n26) | Rang 1 | Rang 1 |
| dev-005 | Cosinusähnlichkeit | – | [n16](https://werzingerma.github.io/#n16) | leer | Rang 1 |
| dev-006 | OpenTelemetry | [n93](https://werzingerma.github.io/#n93) | [n93](https://werzingerma.github.io/#n93) | Rang 1 | Rang 1 |
| dev-007 | Gradient Descent | [n40](https://werzingerma.github.io/#n40) | [n40](https://werzingerma.github.io/#n40) | Rang 1 | Rang 1 |
| dev-008 | Mutation Testing | [n78](https://werzingerma.github.io/#n78) | [n78](https://werzingerma.github.io/#n78) | Rang 1 | Rang 1 |
| dev-009 | Quarto | [osws](https://werzingerma.github.io/#osws) | [osws](https://werzingerma.github.io/#osws) | Rang 1 | Rang 1 |
| dev-010 | RAG | [n82](https://werzingerma.github.io/#n82) | [n82](https://werzingerma.github.io/#n82) | Rang 1 | Rang 1 |
| dev-011 | AGENTS.md | [agents-md](https://werzingerma.github.io/#agents-md) | [agents-md](https://werzingerma.github.io/#agents-md) | Rang 1 | Rang 1 |
| dev-012 | Prompt Injection | [n97](https://werzingerma.github.io/#n97) | [n97](https://werzingerma.github.io/#n97) | Rang 1 | Rang 1 |
| dev-013 | Quantisierung | [n61](https://werzingerma.github.io/#n61) | [n61](https://werzingerma.github.io/#n61) | Rang 1 | Rang 1 |
| dev-014 | DBSCAN | [n32](https://werzingerma.github.io/#n32) | [n32](https://werzingerma.github.io/#n32) | Rang 1 | Rang 1 |
| dev-015 | Naive Bayes | [n31](https://werzingerma.github.io/#n31) | [n31](https://werzingerma.github.io/#n31) | Rang 1 | Rang 1 |
| dev-016 | KV-Cache | [n63](https://werzingerma.github.io/#n63) | [n63](https://werzingerma.github.io/#n63) | Rang 1 | Rang 1 |
| dev-017 | Data Leakage | [n25](https://werzingerma.github.io/#n25) | [n25](https://werzingerma.github.io/#n25) | Rang 1 | Rang 1 |
| dev-018 | Warum ist mein Modell nur auf den Trainingsdaten gut? | – | [n57](https://werzingerma.github.io/#n57) | leer | verfehlt |
| dev-019 | Wie viel Speicher braucht ein lokales Modell? | – | [n61](https://werzingerma.github.io/#n61) | leer | Rang 1 |
| dev-020 | Wie verhindere ich doppelte Importe? | – | [evals](https://werzingerma.github.io/#evals) | leer | Rang 1 |
| dev-021 | Was passiert, wenn zwei Nutzer gleichzeitig speichern? | – | [n3](https://werzingerma.github.io/#n3) | leer | Rang 1 |
| dev-022 | Warum sind meine Testergebnisse zu gut? | – | – | leer | leer |
| dev-023 | Wo bleibt die Antwortzeit? | [tracing](https://werzingerma.github.io/#tracing) | [tracing](https://werzingerma.github.io/#tracing) | Rang 1 | Rang 1 |
| dev-024 | Wie kann ein Filter mit 99 Prozent Genauigkeit unbrauchbar sein? | – | [n36](https://werzingerma.github.io/#n36) | leer | Rang 1 |
| dev-025 | Wie teste ich eine Suche ohne Sprachmodell? | [tools](https://werzingerma.github.io/#tools) | [llm-bench](https://werzingerma.github.io/#llm-bench) | verfehlt | Rang 3 |
| dev-026 | Wann nehme ich RAG und wann Fine-Tuning? | – | [n55](https://werzingerma.github.io/#n55) | leer | Rang 1 |
| dev-027 | Was bedeutet E17 bei Nord und Süd? | [rag-lab](https://werzingerma.github.io/#rag-lab) | [mandanten](https://werzingerma.github.io/#mandanten) | Rang 1 | Rang 1 |
| dev-028 | Wie finde ich Namen vor dem Aufruf eines Sprachmodells? | – | [tools](https://werzingerma.github.io/#tools) | leer | Rang 2 |
| dev-029 | Warum ist eine gültige JSON-Antwort manchmal falsch? | – | [schema](https://werzingerma.github.io/#schema) | leer | Rang 1 |
| dev-030 | Wie vergleiche ich lokale LLMs auf meinem Rechner? | [llm-bench](https://werzingerma.github.io/#llm-bench) | [llm-bench](https://werzingerma.github.io/#llm-bench) | Rang 1 | Rang 1 |
| dev-031 | Was sagt der Median bei einem Ausreißer aus? | – | – | leer | leer |
| dev-032 | Welche Tests brauche ich vor einer API-Migration? | – | [migration](https://werzingerma.github.io/#migration) | leer | Rang 1 |
| dev-033 | Wie erkenne ich eine Geste ohne vollständige Bilder? | [gesten](https://werzingerma.github.io/#gesten) | [gesten](https://werzingerma.github.io/#gesten) | Rang 1 | Rang 1 |
| dev-034 | Wie viele Tokens passen noch in den Prompt? | – | [n50](https://werzingerma.github.io/#n50) | leer | Rang 1 |
| dev-035 | Warum findet die Suche die Anleitung des falschen Kunden? | – | [rag-lab](https://werzingerma.github.io/#rag-lab) | leer | Rang 1 |
| dev-036 | Wie erstelle ich aus einem Notebook ein PDF und eine Word-Datei? | [osws](https://werzingerma.github.io/#osws) | [osws](https://werzingerma.github.io/#osws) | Rang 1 | Rang 1 |
| dev-037 | Was passiert beim Training, wenn die Schrittweite zu groß ist? | – | [n45](https://werzingerma.github.io/#n45) | leer | Rang 2 |
| dev-038 | Was passiert, wenn der Modellaufruf zu lange dauert? | – | [n94](https://werzingerma.github.io/#n94) | leer | Rang 1 |
| dev-039 | Was ist der Unterschied zwischen einem Mock und einem Stub? | – | [n77](https://werzingerma.github.io/#n77) | leer | Rang 1 |
| dev-040 | Warum ändert sich die Antwort bei höherer Temperatur? | – | – | leer | leer |
| dev-041 | Mein Modell lernt auswendig | – | [n34](https://werzingerma.github.io/#n34) | leer | Rang 1 |
| dev-042 | Die richtige Anleitung liegt erst an vierter Stelle | – | [retrieval](https://werzingerma.github.io/#retrieval) | leer | Rang 1 |
| dev-043 | Beide klicken auf Speichern und ein Kommentar verschwindet | – | [n3](https://werzingerma.github.io/#n3) | leer | Rang 1 |
| dev-044 | Zwei Programme benutzen denselben Fehlercode | – | [n14](https://werzingerma.github.io/#n14) | leer | Rang 2 |
| dev-045 | Einen Text als Liste von Zahlen darstellen | – | [n51](https://werzingerma.github.io/#n51) | leer | Rang 1 |
| dev-046 | Eine Gerade durch Messpunkte legen | – | [n26](https://werzingerma.github.io/#n26) | leer | Rang 1 |
| dev-047 | Kontaktdaten durch Platzhalter ersetzen | – | [pii](https://werzingerma.github.io/#pii) | leer | Rang 1 |
| dev-048 | Unbeschriftete Daten in Gruppen aufteilen | – | [n32](https://werzingerma.github.io/#n32) | leer | Rang 1 |
| dev-049 | Meine Gewichte springen immer über das Minimum | – | [n41](https://werzingerma.github.io/#n41) | leer | Rang 1 |
| dev-050 | Die Datenbank ist fertig, der Suchindex noch alt | [evals](https://werzingerma.github.io/#evals) | [evals](https://werzingerma.github.io/#evals) | Rang 1 | Rang 1 |
| dev-051 | Ein langes Handbuch in kleinere Abschnitte zerlegen | – | [vektoren](https://werzingerma.github.io/#vektoren) | leer | Rang 4 |
| dev-052 | Einen Fehler nach dem Wechsel des Kontos nachstellen | [kontext](https://werzingerma.github.io/#kontext) | [kontext](https://werzingerma.github.io/#kontext) | Rang 1 | Rang 1 |
| dev-053 | Eine Kamera meldet nur Änderungen der Helligkeit | [gesten](https://werzingerma.github.io/#gesten) | [gesten](https://werzingerma.github.io/#gesten) | Rang 1 | Rang 1 |
| dev-054 | Ich möchte eine frühere Trainingsrunde exakt nachvollziehen | – | – | leer | leer |
| dev-055 | Der erste Durchlauf ist viel langsamer | – | [pii](https://werzingerma.github.io/#pii) | leer | verfehlt |
| dev-056 | Der Assistent behauptet fertig zu sein, aber die Änderung fehlt | – | – | leer | leer |
| dev-057 | Alten und neuen Dienst mit der gleichen Anfrage füttern | – | [migration](https://werzingerma.github.io/#migration) | leer | Rang 1 |
| dev-058 | Randm Forest | – | [n28](https://werzingerma.github.io/#n28) | leer | Rang 1 |
| dev-059 | Lernarte | – | [n41](https://werzingerma.github.io/#n41) | leer | Rang 1 |
| dev-060 | Overfiting | – | [n34](https://werzingerma.github.io/#n34) | leer | Rang 1 |
| dev-061 | Quantiesierung | – | [n61](https://werzingerma.github.io/#n61) | leer | Rang 1 |
| dev-062 | Kreuzvalidirung | – | [n25](https://werzingerma.github.io/#n25) | leer | Rang 1 |
| dev-063 | Embeddigns | – | [n51](https://werzingerma.github.io/#n51) | leer | Rang 1 |
| dev-064 | OpenTelemtry | – | [n93](https://werzingerma.github.io/#n93) | leer | Rang 1 |
| dev-065 | Mandantentrenung | – | [n95](https://werzingerma.github.io/#n95) | leer | Rang 1 |
| dev-066 | Regresion | – | [n27](https://werzingerma.github.io/#n27) | leer | Rang 1 |
| dev-067 | Backpropogation | – | [n40](https://werzingerma.github.io/#n40) | leer | Rang 1 |
| dev-068 | Machine Learning mit unbalanced classes | – | [n36](https://werzingerma.github.io/#n36) | leer | Rang 1 |
| dev-069 | Learning Rate zu hoch | – | – | leer | leer |
| dev-070 | Feature Engineering für Tickets | – | [n24](https://werzingerma.github.io/#n24) | leer | Rang 1 |
| dev-071 | LLM lokal benchmarken | – | [llm-bench](https://werzingerma.github.io/#llm-bench) | leer | Rang 1 |
| dev-072 | Warum brauche ich einen Holdout beim Testing? | – | [n80](https://werzingerma.github.io/#n80) | leer | Rang 1 |
| dev-073 | JSON Schema für Quellen prüfen | [schema](https://werzingerma.github.io/#schema) | [n66](https://werzingerma.github.io/#n66) | Rang 1 | Rang 1 |
| dev-074 | Retrieval mit Keyword Search und Embeddings | – | [vektoren](https://werzingerma.github.io/#vektoren) | leer | verfehlt |
| dev-075 | Wie funktioniert Early Stopping beim Training? | – | [n44](https://werzingerma.github.io/#n44) | leer | Rang 1 |
| dev-076 | Timeout beim Model Call | – | [n94](https://werzingerma.github.io/#n94) | leer | Rang 1 |
| dev-077 | Vektoren mit weniger Embedding Dimensions speichern | – | [vektoren](https://werzingerma.github.io/#vektoren) | leer | Rang 1 |
| dev-078 | Index | [n69](https://werzingerma.github.io/#n69) | [n69](https://werzingerma.github.io/#n69) | Rang 1 | Rang 1 |
| dev-079 | Cache | [n63](https://werzingerma.github.io/#n63) | [n63](https://werzingerma.github.io/#n63) | Rang 1 | Rang 1 |
| dev-080 | Gradient | [n21](https://werzingerma.github.io/#n21) | [n43](https://werzingerma.github.io/#n43) | Rang 1 | Rang 1 |
| dev-081 | Speicher | [n2](https://werzingerma.github.io/#n2) | [n2](https://werzingerma.github.io/#n2) | Rang 1 | Rang 1 |
| dev-082 | Agenten | [n14](https://werzingerma.github.io/#n14) | [n14](https://werzingerma.github.io/#n14) | Rang 2 | Rang 2 |
| dev-083 | Precision | [n36](https://werzingerma.github.io/#n36) | [n36](https://werzingerma.github.io/#n36) | Rang 1 | Rang 1 |
| dev-084 | Regression | [n27](https://werzingerma.github.io/#n27) | [n27](https://werzingerma.github.io/#n27) | Rang 1 | Rang 1 |
| dev-085 | Kontext | [n50](https://werzingerma.github.io/#n50) | [n50](https://werzingerma.github.io/#n50) | Rang 1 | Rang 1 |
| dev-086 | Suche | [n67](https://werzingerma.github.io/#n67) | [n67](https://werzingerma.github.io/#n67) | Rang 1 | Rang 1 |
| dev-087 | E17 | [n67](https://werzingerma.github.io/#n67) | [n67](https://werzingerma.github.io/#n67) | Rang 1 | Rang 1 |
| dev-088 | Wie viele Urlaubstage habe ich noch? | – | – | korrekt leer | korrekt leer |
| dev-089 | Wie backe ich Sauerteigbrot? | – | – | korrekt leer | korrekt leer |
| dev-090 | PDF bearbeiten | [tools](https://werzingerma.github.io/#tools) | – | Fehlalarm | korrekt leer |
| dev-091 | Wie programmiere ich einen Schachcomputer in Java? | – | – | korrekt leer | korrekt leer |
| dev-092 | Preise für die Lizenz von Exportsystem Nord | – | – | korrekt leer | korrekt leer |
| dev-093 | Support Telefonnummer | [pii](https://werzingerma.github.io/#pii) | [pii](https://werzingerma.github.io/#pii) | Fehlalarm | Fehlalarm |
| dev-094 | Angular Material | – | – | korrekt leer | korrekt leer |
| dev-095 | Python installieren | – | – | korrekt leer | korrekt leer |
| dev-096 | PostgreSQL auf FreeBSD installieren | – | – | korrekt leer | korrekt leer |
| dev-097 | Welche Grafikkarte soll ich heute kaufen? | – | – | korrekt leer | korrekt leer |
| dev-098 | GitHub Rechnung als PDF herunterladen | – | – | korrekt leer | korrekt leer |
| dev-099 | Wie kündige ich mein Abo beim Fitnessstudio? | – | – | korrekt leer | korrekt leer |
| dev-100 | Wetter morgen in Berlin | – | – | korrekt leer | korrekt leer |
