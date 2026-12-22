# Wie gut funktioniert die bisherige Wiki-Suche?

Der Vergleich umfasst 113 Dokumente und 100 Entwicklungsfragen. Die [Methodik](../README.md#auswertung) erklärt die Relevanzstufen und die unterschiedlichen Nenner.

## Vollsuche

Bei 34 von 87 beantwortbaren Anfragen steht ein passender Abschnitt ganz oben. Bei 52 fehlt ein passender Treffer unter den ersten 5. Davon haben 51 eine leere Trefferliste.

Für 2 von 13 Fragen ohne Antwort liefert die Suche trotzdem einen Vorschlag.

| Gruppe | Anzahl | Hit@1 | Recall@5 | MRR@5 | nDCG@5 | Fehlalarme |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Fachbegriffe | 17 | 94,1 % | 84,3 % | 0,941 | 0,882 | – |
| Fragen | 23 | 21,7 % | 19,6 % | 0,217 | 0,196 | – |
| Umschreibungen | 17 | 17,6 % | 10,8 % | 0,176 | 0,122 | – |
| Tippfehler | 10 | 0,0 % | 0,0 % | 0,000 | 0,000 | – |
| Deutsch und Englisch | 10 | 10,0 % | 5,0 % | 0,100 | 0,061 | – |
| Mehrdeutige Begriffe | 10 | 90,0 % | 75,2 % | 0,950 | 0,768 | – |
| Ohne Antwort | 13 | – | – | – | – | 15,4 % |
| Gesamt | 100 | 39,1 % | 33,0 % | 0,397 | 0,343 | 15,4 % |

### Einzelne Suchanfragen

Bei mehreren passenden Abschnitten zählt der erste relevante Treffer für den Rang. Die Spalte „Ziele“ enthält alle Urteile mit mindestens zwei Punkten. Die Links führen ins aktuelle Wiki.

| ID | Anfrage | Ziele | Gefunden | Erster relevanter Rang |
| --- | --- | --- | --- | --- |
| dev-001 | Random Forest | [n28](https://werzingerma.github.io/#n28), [n29](https://werzingerma.github.io/#n29) | [n28](https://werzingerma.github.io/#n28), [plattform](https://werzingerma.github.io/#plattform) | 1 |
| dev-002 | Lernrate | [n41](https://werzingerma.github.io/#n41), [n40](https://werzingerma.github.io/#n40) | [n41](https://werzingerma.github.io/#n41), [n29](https://werzingerma.github.io/#n29), [n40](https://werzingerma.github.io/#n40), [n91](https://werzingerma.github.io/#n91), [agents-md](https://werzingerma.github.io/#agents-md) | 1 |
| dev-003 | Overfitting | [n34](https://werzingerma.github.io/#n34), [n44](https://werzingerma.github.io/#n44), [n35](https://werzingerma.github.io/#n35) | [n34](https://werzingerma.github.io/#n34) | 1 |
| dev-004 | Lineare Regression | [n26](https://werzingerma.github.io/#n26) | [n26](https://werzingerma.github.io/#n26), [n27](https://werzingerma.github.io/#n27), [n37](https://werzingerma.github.io/#n37) | 1 |
| dev-005 | Cosinusähnlichkeit | [n16](https://werzingerma.github.io/#n16) | – | verfehlt |
| dev-006 | OpenTelemetry | [n93](https://werzingerma.github.io/#n93), [tracing](https://werzingerma.github.io/#tracing) | [n93](https://werzingerma.github.io/#n93), [tracing](https://werzingerma.github.io/#tracing) | 1 |
| dev-007 | Gradient Descent | [n40](https://werzingerma.github.io/#n40), [n41](https://werzingerma.github.io/#n41) | [n40](https://werzingerma.github.io/#n40) | 1 |
| dev-008 | Mutation Testing | [n78](https://werzingerma.github.io/#n78) | [n78](https://werzingerma.github.io/#n78) | 1 |
| dev-009 | Quarto | [osws](https://werzingerma.github.io/#osws) | [osws](https://werzingerma.github.io/#osws) | 1 |
| dev-010 | RAG | [rag-lab](https://werzingerma.github.io/#rag-lab), [retrieval](https://werzingerma.github.io/#retrieval), [n55](https://werzingerma.github.io/#n55), [n82](https://werzingerma.github.io/#n82) | [n82](https://werzingerma.github.io/#n82), [rag-lab](https://werzingerma.github.io/#rag-lab), [n55](https://werzingerma.github.io/#n55), [retrieval](https://werzingerma.github.io/#retrieval), [n14](https://werzingerma.github.io/#n14) | 1 |
| dev-011 | AGENTS.md | [agents-md](https://werzingerma.github.io/#agents-md) | [agents-md](https://werzingerma.github.io/#agents-md) | 1 |
| dev-012 | Prompt Injection | [n97](https://werzingerma.github.io/#n97) | [n97](https://werzingerma.github.io/#n97) | 1 |
| dev-013 | Quantisierung | [n61](https://werzingerma.github.io/#n61), [llm-bench](https://werzingerma.github.io/#llm-bench) | [n61](https://werzingerma.github.io/#n61), [n59](https://werzingerma.github.io/#n59), [llm-bench](https://werzingerma.github.io/#llm-bench) | 1 |
| dev-014 | DBSCAN | [n32](https://werzingerma.github.io/#n32) | [n32](https://werzingerma.github.io/#n32) | 1 |
| dev-015 | Naive Bayes | [n31](https://werzingerma.github.io/#n31) | [n31](https://werzingerma.github.io/#n31) | 1 |
| dev-016 | KV-Cache | [n63](https://werzingerma.github.io/#n63) | [n63](https://werzingerma.github.io/#n63), [n60](https://werzingerma.github.io/#n60) | 1 |
| dev-017 | Data Leakage | [n25](https://werzingerma.github.io/#n25) | [n25](https://werzingerma.github.io/#n25) | 1 |
| dev-018 | Warum ist mein Modell nur auf den Trainingsdaten gut? | [n34](https://werzingerma.github.io/#n34), [n25](https://werzingerma.github.io/#n25), [n44](https://werzingerma.github.io/#n44) | – | verfehlt |
| dev-019 | Wie viel Speicher braucht ein lokales Modell? | [n60](https://werzingerma.github.io/#n60), [n61](https://werzingerma.github.io/#n61), [n63](https://werzingerma.github.io/#n63) | – | verfehlt |
| dev-020 | Wie verhindere ich doppelte Importe? | [n75](https://werzingerma.github.io/#n75), [evals](https://werzingerma.github.io/#evals), [n84](https://werzingerma.github.io/#n84) | – | verfehlt |
| dev-021 | Was passiert, wenn zwei Nutzer gleichzeitig speichern? | [n3](https://werzingerma.github.io/#n3) | – | verfehlt |
| dev-022 | Warum sind meine Testergebnisse zu gut? | [n25](https://werzingerma.github.io/#n25), [n37](https://werzingerma.github.io/#n37), [n80](https://werzingerma.github.io/#n80) | – | verfehlt |
| dev-023 | Wo bleibt die Antwortzeit? | [tracing](https://werzingerma.github.io/#tracing), [n93](https://werzingerma.github.io/#n93) | [tracing](https://werzingerma.github.io/#tracing) | 1 |
| dev-024 | Wie kann ein Filter mit 99 Prozent Genauigkeit unbrauchbar sein? | [n36](https://werzingerma.github.io/#n36) | – | verfehlt |
| dev-025 | Wie teste ich eine Suche ohne Sprachmodell? | [rag-lab](https://werzingerma.github.io/#rag-lab), [n81](https://werzingerma.github.io/#n81), [retrieval](https://werzingerma.github.io/#retrieval), [n80](https://werzingerma.github.io/#n80) | [tools](https://werzingerma.github.io/#tools) | verfehlt |
| dev-026 | Wann nehme ich RAG und wann Fine-Tuning? | [n55](https://werzingerma.github.io/#n55) | – | verfehlt |
| dev-027 | Was bedeutet E17 bei Nord und Süd? | [rag-lab](https://werzingerma.github.io/#rag-lab), [tools](https://werzingerma.github.io/#tools), [mandanten](https://werzingerma.github.io/#mandanten) | [rag-lab](https://werzingerma.github.io/#rag-lab), [tools](https://werzingerma.github.io/#tools), [mandanten](https://werzingerma.github.io/#mandanten), [schema](https://werzingerma.github.io/#schema) | 1 |
| dev-028 | Wie finde ich Namen vor dem Aufruf eines Sprachmodells? | [pii](https://werzingerma.github.io/#pii) | – | verfehlt |
| dev-029 | Warum ist eine gültige JSON-Antwort manchmal falsch? | [schema](https://werzingerma.github.io/#schema), [n66](https://werzingerma.github.io/#n66) | – | verfehlt |
| dev-030 | Wie vergleiche ich lokale LLMs auf meinem Rechner? | [llm-bench](https://werzingerma.github.io/#llm-bench) | [llm-bench](https://werzingerma.github.io/#llm-bench) | 1 |
| dev-031 | Was sagt der Median bei einem Ausreißer aus? | [n19](https://werzingerma.github.io/#n19), [n86](https://werzingerma.github.io/#n86) | – | verfehlt |
| dev-032 | Welche Tests brauche ich vor einer API-Migration? | [migration](https://werzingerma.github.io/#migration), [n76](https://werzingerma.github.io/#n76) | – | verfehlt |
| dev-033 | Wie erkenne ich eine Geste ohne vollständige Bilder? | [gesten](https://werzingerma.github.io/#gesten) | [gesten](https://werzingerma.github.io/#gesten) | 1 |
| dev-034 | Wie viele Tokens passen noch in den Prompt? | [n50](https://werzingerma.github.io/#n50) | – | verfehlt |
| dev-035 | Warum findet die Suche die Anleitung des falschen Kunden? | [mandanten](https://werzingerma.github.io/#mandanten), [rag-lab](https://werzingerma.github.io/#rag-lab), [n95](https://werzingerma.github.io/#n95), [kontext](https://werzingerma.github.io/#kontext) | – | verfehlt |
| dev-036 | Wie erstelle ich aus einem Notebook ein PDF und eine Word-Datei? | [osws](https://werzingerma.github.io/#osws) | [osws](https://werzingerma.github.io/#osws) | 1 |
| dev-037 | Was passiert beim Training, wenn die Schrittweite zu groß ist? | [n41](https://werzingerma.github.io/#n41), [n40](https://werzingerma.github.io/#n40) | – | verfehlt |
| dev-038 | Was passiert, wenn der Modellaufruf zu lange dauert? | [tracing](https://werzingerma.github.io/#tracing), [n94](https://werzingerma.github.io/#n94) | – | verfehlt |
| dev-039 | Was ist der Unterschied zwischen einem Mock und einem Stub? | [n77](https://werzingerma.github.io/#n77) | – | verfehlt |
| dev-040 | Warum ändert sich die Antwort bei höherer Temperatur? | [n52](https://werzingerma.github.io/#n52) | – | verfehlt |
| dev-041 | Mein Modell lernt auswendig | [n34](https://werzingerma.github.io/#n34), [n44](https://werzingerma.github.io/#n44) | – | verfehlt |
| dev-042 | Die richtige Anleitung liegt erst an vierter Stelle | [n81](https://werzingerma.github.io/#n81), [retrieval](https://werzingerma.github.io/#retrieval), [n68](https://werzingerma.github.io/#n68) | – | verfehlt |
| dev-043 | Beide klicken auf Speichern und ein Kommentar verschwindet | [n3](https://werzingerma.github.io/#n3) | – | verfehlt |
| dev-044 | Zwei Programme benutzen denselben Fehlercode | [rag-lab](https://werzingerma.github.io/#rag-lab), [tools](https://werzingerma.github.io/#tools), [mandanten](https://werzingerma.github.io/#mandanten) | – | verfehlt |
| dev-045 | Einen Text als Liste von Zahlen darstellen | [n51](https://werzingerma.github.io/#n51), [n16](https://werzingerma.github.io/#n16) | – | verfehlt |
| dev-046 | Eine Gerade durch Messpunkte legen | [n26](https://werzingerma.github.io/#n26) | – | verfehlt |
| dev-047 | Kontaktdaten durch Platzhalter ersetzen | [pii](https://werzingerma.github.io/#pii) | – | verfehlt |
| dev-048 | Unbeschriftete Daten in Gruppen aufteilen | [n32](https://werzingerma.github.io/#n32) | – | verfehlt |
| dev-049 | Meine Gewichte springen immer über das Minimum | [n41](https://werzingerma.github.io/#n41), [n40](https://werzingerma.github.io/#n40) | – | verfehlt |
| dev-050 | Die Datenbank ist fertig, der Suchindex noch alt | [n10](https://werzingerma.github.io/#n10), [n12](https://werzingerma.github.io/#n12), [evals](https://werzingerma.github.io/#evals) | [evals](https://werzingerma.github.io/#evals) | 1 |
| dev-051 | Ein langes Handbuch in kleinere Abschnitte zerlegen | [n68](https://werzingerma.github.io/#n68) | – | verfehlt |
| dev-052 | Einen Fehler nach dem Wechsel des Kontos nachstellen | [kontext](https://werzingerma.github.io/#kontext), [mandanten](https://werzingerma.github.io/#mandanten) | [kontext](https://werzingerma.github.io/#kontext) | 1 |
| dev-053 | Eine Kamera meldet nur Änderungen der Helligkeit | [gesten](https://werzingerma.github.io/#gesten) | [gesten](https://werzingerma.github.io/#gesten) | 1 |
| dev-054 | Ich möchte eine frühere Trainingsrunde exakt nachvollziehen | [n91](https://werzingerma.github.io/#n91) | – | verfehlt |
| dev-055 | Der erste Durchlauf ist viel langsamer | [n87](https://werzingerma.github.io/#n87), [llm-bench](https://werzingerma.github.io/#llm-bench) | – | verfehlt |
| dev-056 | Der Assistent behauptet fertig zu sein, aber die Änderung fehlt | [evals](https://werzingerma.github.io/#evals), [n84](https://werzingerma.github.io/#n84) | – | verfehlt |
| dev-057 | Alten und neuen Dienst mit der gleichen Anfrage füttern | [migration](https://werzingerma.github.io/#migration) | – | verfehlt |
| dev-058 | Randm Forest | [n28](https://werzingerma.github.io/#n28) | – | verfehlt |
| dev-059 | Lernarte | [n41](https://werzingerma.github.io/#n41) | – | verfehlt |
| dev-060 | Overfiting | [n34](https://werzingerma.github.io/#n34) | – | verfehlt |
| dev-061 | Quantiesierung | [n61](https://werzingerma.github.io/#n61) | – | verfehlt |
| dev-062 | Kreuzvalidirung | [n25](https://werzingerma.github.io/#n25) | – | verfehlt |
| dev-063 | Embeddigns | [n51](https://werzingerma.github.io/#n51) | – | verfehlt |
| dev-064 | OpenTelemtry | [n93](https://werzingerma.github.io/#n93), [tracing](https://werzingerma.github.io/#tracing) | – | verfehlt |
| dev-065 | Mandantentrenung | [n95](https://werzingerma.github.io/#n95), [mandanten](https://werzingerma.github.io/#mandanten) | – | verfehlt |
| dev-066 | Regresion | [n26](https://werzingerma.github.io/#n26), [n27](https://werzingerma.github.io/#n27) | – | verfehlt |
| dev-067 | Backpropogation | [n40](https://werzingerma.github.io/#n40) | – | verfehlt |
| dev-068 | Machine Learning mit unbalanced classes | [n36](https://werzingerma.github.io/#n36) | – | verfehlt |
| dev-069 | Learning Rate zu hoch | [n41](https://werzingerma.github.io/#n41) | – | verfehlt |
| dev-070 | Feature Engineering für Tickets | [n24](https://werzingerma.github.io/#n24) | – | verfehlt |
| dev-071 | LLM lokal benchmarken | [llm-bench](https://werzingerma.github.io/#llm-bench) | – | verfehlt |
| dev-072 | Warum brauche ich einen Holdout beim Testing? | [n80](https://werzingerma.github.io/#n80), [n25](https://werzingerma.github.io/#n25) | – | verfehlt |
| dev-073 | JSON Schema für Quellen prüfen | [schema](https://werzingerma.github.io/#schema), [n66](https://werzingerma.github.io/#n66) | [schema](https://werzingerma.github.io/#schema) | 1 |
| dev-074 | Retrieval mit Keyword Search und Embeddings | [n67](https://werzingerma.github.io/#n67), [retrieval](https://werzingerma.github.io/#retrieval) | – | verfehlt |
| dev-075 | Wie funktioniert Early Stopping beim Training? | [n44](https://werzingerma.github.io/#n44) | – | verfehlt |
| dev-076 | Timeout beim Model Call | [tracing](https://werzingerma.github.io/#tracing), [n94](https://werzingerma.github.io/#n94) | – | verfehlt |
| dev-077 | Vektoren mit weniger Embedding Dimensions speichern | [vektoren](https://werzingerma.github.io/#vektoren) | – | verfehlt |
| dev-078 | Index | [n9](https://werzingerma.github.io/#n9), [n69](https://werzingerma.github.io/#n69), [n12](https://werzingerma.github.io/#n12) | [n69](https://werzingerma.github.io/#n69), [n68](https://werzingerma.github.io/#n68), [n9](https://werzingerma.github.io/#n9), [n90](https://werzingerma.github.io/#n90), [n10](https://werzingerma.github.io/#n10) | 1 |
| dev-079 | Cache | [n63](https://werzingerma.github.io/#n63), [kontext](https://werzingerma.github.io/#kontext), [mandanten](https://werzingerma.github.io/#mandanten) | [n63](https://werzingerma.github.io/#n63), [kontext](https://werzingerma.github.io/#kontext), [n87](https://werzingerma.github.io/#n87), [n5](https://werzingerma.github.io/#n5), [n60](https://werzingerma.github.io/#n60) | 1 |
| dev-080 | Gradient | [n21](https://werzingerma.github.io/#n21), [n40](https://werzingerma.github.io/#n40), [n43](https://werzingerma.github.io/#n43) | [n21](https://werzingerma.github.io/#n21), [n29](https://werzingerma.github.io/#n29), [n40](https://werzingerma.github.io/#n40), [n43](https://werzingerma.github.io/#n43), [n42](https://werzingerma.github.io/#n42) | 1 |
| dev-081 | Speicher | [n2](https://werzingerma.github.io/#n2), [n60](https://werzingerma.github.io/#n60), [vektoren](https://werzingerma.github.io/#vektoren) | [n2](https://werzingerma.github.io/#n2), [n56](https://werzingerma.github.io/#n56), [n60](https://werzingerma.github.io/#n60), [vektoren](https://werzingerma.github.io/#vektoren), [n9](https://werzingerma.github.io/#n9) | 1 |
| dev-082 | Agenten | [n72](https://werzingerma.github.io/#n72), [n73](https://werzingerma.github.io/#n73), [n74](https://werzingerma.github.io/#n74), [n84](https://werzingerma.github.io/#n84), [tools](https://werzingerma.github.io/#tools) | [n14](https://werzingerma.github.io/#n14), [n84](https://werzingerma.github.io/#n84), [n73](https://werzingerma.github.io/#n73), [evals](https://werzingerma.github.io/#evals), [tools](https://werzingerma.github.io/#tools) | 2 |
| dev-083 | Precision | [n36](https://werzingerma.github.io/#n36), [osws](https://werzingerma.github.io/#osws) | [n36](https://werzingerma.github.io/#n36), [osws](https://werzingerma.github.io/#osws) | 1 |
| dev-084 | Regression | [n26](https://werzingerma.github.io/#n26), [n27](https://werzingerma.github.io/#n27), [n76](https://werzingerma.github.io/#n76) | [n27](https://werzingerma.github.io/#n27), [n26](https://werzingerma.github.io/#n26), [n37](https://werzingerma.github.io/#n37), [n80](https://werzingerma.github.io/#n80), [n76](https://werzingerma.github.io/#n76) | 1 |
| dev-085 | Kontext | [n50](https://werzingerma.github.io/#n50), [n65](https://werzingerma.github.io/#n65), [kontext](https://werzingerma.github.io/#kontext) | [n50](https://werzingerma.github.io/#n50), [n97](https://werzingerma.github.io/#n97), [n63](https://werzingerma.github.io/#n63), [n62](https://werzingerma.github.io/#n62), [n59](https://werzingerma.github.io/#n59) | 1 |
| dev-086 | Suche | [n67](https://werzingerma.github.io/#n67), [rag-lab](https://werzingerma.github.io/#rag-lab), [retrieval](https://werzingerma.github.io/#retrieval), [n81](https://werzingerma.github.io/#n81) | [n67](https://werzingerma.github.io/#n67), [retrieval](https://werzingerma.github.io/#retrieval), [mcp](https://werzingerma.github.io/#mcp), [rag-lab](https://werzingerma.github.io/#rag-lab), [n1](https://werzingerma.github.io/#n1) | 1 |
| dev-087 | E17 | [rag-lab](https://werzingerma.github.io/#rag-lab), [mandanten](https://werzingerma.github.io/#mandanten), [tools](https://werzingerma.github.io/#tools), [n67](https://werzingerma.github.io/#n67) | [n67](https://werzingerma.github.io/#n67), [n72](https://werzingerma.github.io/#n72), [rag-lab](https://werzingerma.github.io/#rag-lab), [retrieval](https://werzingerma.github.io/#retrieval), [kontext](https://werzingerma.github.io/#kontext) | 1 |
| dev-088 | Wie viele Urlaubstage habe ich noch? | – | – | korrekt leer |
| dev-089 | Wie backe ich Sauerteigbrot? | – | – | korrekt leer |
| dev-090 | PDF bearbeiten | – | [tools](https://werzingerma.github.io/#tools) | Fehlalarm |
| dev-091 | Wie programmiere ich einen Schachcomputer in Java? | – | – | korrekt leer |
| dev-092 | Preise für die Lizenz von Exportsystem Nord | – | – | korrekt leer |
| dev-093 | Support Telefonnummer | – | [pii](https://werzingerma.github.io/#pii), [tools](https://werzingerma.github.io/#tools) | Fehlalarm |
| dev-094 | Angular Material | – | – | korrekt leer |
| dev-095 | Python installieren | – | – | korrekt leer |
| dev-096 | PostgreSQL auf FreeBSD installieren | – | – | korrekt leer |
| dev-097 | Welche Grafikkarte soll ich heute kaufen? | – | – | korrekt leer |
| dev-098 | GitHub Rechnung als PDF herunterladen | – | – | korrekt leer |
| dev-099 | Wie kündige ich mein Abo beim Fitnessstudio? | – | – | korrekt leer |
| dev-100 | Wetter morgen in Berlin | – | – | korrekt leer |

## Startseite

Bei 34 von 87 beantwortbaren Anfragen steht ein passender Abschnitt ganz oben. Bei 52 fehlt ein passender Treffer unter den ersten 3. Davon haben 51 eine leere Trefferliste.

Für 2 von 13 Fragen ohne Antwort liefert die Suche trotzdem einen Vorschlag.

| Gruppe | Anzahl | Hit@1 | Recall@3 | MRR@3 | nDCG@3 | Fehlalarme |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Fachbegriffe | 17 | 94,1 % | 82,8 % | 0,941 | 0,874 | – |
| Fragen | 23 | 21,7 % | 19,6 % | 0,217 | 0,196 | – |
| Umschreibungen | 17 | 17,6 % | 10,8 % | 0,176 | 0,122 | – |
| Tippfehler | 10 | 0,0 % | 0,0 % | 0,000 | 0,000 | – |
| Deutsch und Englisch | 10 | 10,0 % | 5,0 % | 0,100 | 0,061 | – |
| Mehrdeutige Begriffe | 10 | 90,0 % | 60,7 % | 0,950 | 0,729 | – |
| Ohne Antwort | 13 | – | – | – | – | 15,4 % |
| Gesamt | 100 | 39,1 % | 31,0 % | 0,397 | 0,337 | 15,4 % |

### Einzelne Suchanfragen

Bei mehreren passenden Abschnitten zählt der erste relevante Treffer für den Rang. Die Spalte „Ziele“ enthält alle Urteile mit mindestens zwei Punkten. Die Links führen ins aktuelle Wiki.

| ID | Anfrage | Ziele | Gefunden | Erster relevanter Rang |
| --- | --- | --- | --- | --- |
| dev-001 | Random Forest | [n28](https://werzingerma.github.io/#n28), [n29](https://werzingerma.github.io/#n29) | [n28](https://werzingerma.github.io/#n28), [plattform](https://werzingerma.github.io/#plattform) | 1 |
| dev-002 | Lernrate | [n41](https://werzingerma.github.io/#n41), [n40](https://werzingerma.github.io/#n40) | [n41](https://werzingerma.github.io/#n41), [n29](https://werzingerma.github.io/#n29), [n40](https://werzingerma.github.io/#n40) | 1 |
| dev-003 | Overfitting | [n34](https://werzingerma.github.io/#n34), [n44](https://werzingerma.github.io/#n44), [n35](https://werzingerma.github.io/#n35) | [n34](https://werzingerma.github.io/#n34) | 1 |
| dev-004 | Lineare Regression | [n26](https://werzingerma.github.io/#n26) | [n26](https://werzingerma.github.io/#n26), [n27](https://werzingerma.github.io/#n27), [n37](https://werzingerma.github.io/#n37) | 1 |
| dev-005 | Cosinusähnlichkeit | [n16](https://werzingerma.github.io/#n16) | – | verfehlt |
| dev-006 | OpenTelemetry | [n93](https://werzingerma.github.io/#n93), [tracing](https://werzingerma.github.io/#tracing) | [n93](https://werzingerma.github.io/#n93), [tracing](https://werzingerma.github.io/#tracing) | 1 |
| dev-007 | Gradient Descent | [n40](https://werzingerma.github.io/#n40), [n41](https://werzingerma.github.io/#n41) | [n40](https://werzingerma.github.io/#n40) | 1 |
| dev-008 | Mutation Testing | [n78](https://werzingerma.github.io/#n78) | [n78](https://werzingerma.github.io/#n78) | 1 |
| dev-009 | Quarto | [osws](https://werzingerma.github.io/#osws) | [osws](https://werzingerma.github.io/#osws) | 1 |
| dev-010 | RAG | [rag-lab](https://werzingerma.github.io/#rag-lab), [retrieval](https://werzingerma.github.io/#retrieval), [n55](https://werzingerma.github.io/#n55), [n82](https://werzingerma.github.io/#n82) | [n82](https://werzingerma.github.io/#n82), [rag-lab](https://werzingerma.github.io/#rag-lab), [n55](https://werzingerma.github.io/#n55) | 1 |
| dev-011 | AGENTS.md | [agents-md](https://werzingerma.github.io/#agents-md) | [agents-md](https://werzingerma.github.io/#agents-md) | 1 |
| dev-012 | Prompt Injection | [n97](https://werzingerma.github.io/#n97) | [n97](https://werzingerma.github.io/#n97) | 1 |
| dev-013 | Quantisierung | [n61](https://werzingerma.github.io/#n61), [llm-bench](https://werzingerma.github.io/#llm-bench) | [n61](https://werzingerma.github.io/#n61), [n59](https://werzingerma.github.io/#n59), [llm-bench](https://werzingerma.github.io/#llm-bench) | 1 |
| dev-014 | DBSCAN | [n32](https://werzingerma.github.io/#n32) | [n32](https://werzingerma.github.io/#n32) | 1 |
| dev-015 | Naive Bayes | [n31](https://werzingerma.github.io/#n31) | [n31](https://werzingerma.github.io/#n31) | 1 |
| dev-016 | KV-Cache | [n63](https://werzingerma.github.io/#n63) | [n63](https://werzingerma.github.io/#n63), [n60](https://werzingerma.github.io/#n60) | 1 |
| dev-017 | Data Leakage | [n25](https://werzingerma.github.io/#n25) | [n25](https://werzingerma.github.io/#n25) | 1 |
| dev-018 | Warum ist mein Modell nur auf den Trainingsdaten gut? | [n34](https://werzingerma.github.io/#n34), [n25](https://werzingerma.github.io/#n25), [n44](https://werzingerma.github.io/#n44) | – | verfehlt |
| dev-019 | Wie viel Speicher braucht ein lokales Modell? | [n60](https://werzingerma.github.io/#n60), [n61](https://werzingerma.github.io/#n61), [n63](https://werzingerma.github.io/#n63) | – | verfehlt |
| dev-020 | Wie verhindere ich doppelte Importe? | [n75](https://werzingerma.github.io/#n75), [evals](https://werzingerma.github.io/#evals), [n84](https://werzingerma.github.io/#n84) | – | verfehlt |
| dev-021 | Was passiert, wenn zwei Nutzer gleichzeitig speichern? | [n3](https://werzingerma.github.io/#n3) | – | verfehlt |
| dev-022 | Warum sind meine Testergebnisse zu gut? | [n25](https://werzingerma.github.io/#n25), [n37](https://werzingerma.github.io/#n37), [n80](https://werzingerma.github.io/#n80) | – | verfehlt |
| dev-023 | Wo bleibt die Antwortzeit? | [tracing](https://werzingerma.github.io/#tracing), [n93](https://werzingerma.github.io/#n93) | [tracing](https://werzingerma.github.io/#tracing) | 1 |
| dev-024 | Wie kann ein Filter mit 99 Prozent Genauigkeit unbrauchbar sein? | [n36](https://werzingerma.github.io/#n36) | – | verfehlt |
| dev-025 | Wie teste ich eine Suche ohne Sprachmodell? | [rag-lab](https://werzingerma.github.io/#rag-lab), [n81](https://werzingerma.github.io/#n81), [retrieval](https://werzingerma.github.io/#retrieval), [n80](https://werzingerma.github.io/#n80) | [tools](https://werzingerma.github.io/#tools) | verfehlt |
| dev-026 | Wann nehme ich RAG und wann Fine-Tuning? | [n55](https://werzingerma.github.io/#n55) | – | verfehlt |
| dev-027 | Was bedeutet E17 bei Nord und Süd? | [rag-lab](https://werzingerma.github.io/#rag-lab), [tools](https://werzingerma.github.io/#tools), [mandanten](https://werzingerma.github.io/#mandanten) | [rag-lab](https://werzingerma.github.io/#rag-lab), [tools](https://werzingerma.github.io/#tools), [mandanten](https://werzingerma.github.io/#mandanten) | 1 |
| dev-028 | Wie finde ich Namen vor dem Aufruf eines Sprachmodells? | [pii](https://werzingerma.github.io/#pii) | – | verfehlt |
| dev-029 | Warum ist eine gültige JSON-Antwort manchmal falsch? | [schema](https://werzingerma.github.io/#schema), [n66](https://werzingerma.github.io/#n66) | – | verfehlt |
| dev-030 | Wie vergleiche ich lokale LLMs auf meinem Rechner? | [llm-bench](https://werzingerma.github.io/#llm-bench) | [llm-bench](https://werzingerma.github.io/#llm-bench) | 1 |
| dev-031 | Was sagt der Median bei einem Ausreißer aus? | [n19](https://werzingerma.github.io/#n19), [n86](https://werzingerma.github.io/#n86) | – | verfehlt |
| dev-032 | Welche Tests brauche ich vor einer API-Migration? | [migration](https://werzingerma.github.io/#migration), [n76](https://werzingerma.github.io/#n76) | – | verfehlt |
| dev-033 | Wie erkenne ich eine Geste ohne vollständige Bilder? | [gesten](https://werzingerma.github.io/#gesten) | [gesten](https://werzingerma.github.io/#gesten) | 1 |
| dev-034 | Wie viele Tokens passen noch in den Prompt? | [n50](https://werzingerma.github.io/#n50) | – | verfehlt |
| dev-035 | Warum findet die Suche die Anleitung des falschen Kunden? | [mandanten](https://werzingerma.github.io/#mandanten), [rag-lab](https://werzingerma.github.io/#rag-lab), [n95](https://werzingerma.github.io/#n95), [kontext](https://werzingerma.github.io/#kontext) | – | verfehlt |
| dev-036 | Wie erstelle ich aus einem Notebook ein PDF und eine Word-Datei? | [osws](https://werzingerma.github.io/#osws) | [osws](https://werzingerma.github.io/#osws) | 1 |
| dev-037 | Was passiert beim Training, wenn die Schrittweite zu groß ist? | [n41](https://werzingerma.github.io/#n41), [n40](https://werzingerma.github.io/#n40) | – | verfehlt |
| dev-038 | Was passiert, wenn der Modellaufruf zu lange dauert? | [tracing](https://werzingerma.github.io/#tracing), [n94](https://werzingerma.github.io/#n94) | – | verfehlt |
| dev-039 | Was ist der Unterschied zwischen einem Mock und einem Stub? | [n77](https://werzingerma.github.io/#n77) | – | verfehlt |
| dev-040 | Warum ändert sich die Antwort bei höherer Temperatur? | [n52](https://werzingerma.github.io/#n52) | – | verfehlt |
| dev-041 | Mein Modell lernt auswendig | [n34](https://werzingerma.github.io/#n34), [n44](https://werzingerma.github.io/#n44) | – | verfehlt |
| dev-042 | Die richtige Anleitung liegt erst an vierter Stelle | [n81](https://werzingerma.github.io/#n81), [retrieval](https://werzingerma.github.io/#retrieval), [n68](https://werzingerma.github.io/#n68) | – | verfehlt |
| dev-043 | Beide klicken auf Speichern und ein Kommentar verschwindet | [n3](https://werzingerma.github.io/#n3) | – | verfehlt |
| dev-044 | Zwei Programme benutzen denselben Fehlercode | [rag-lab](https://werzingerma.github.io/#rag-lab), [tools](https://werzingerma.github.io/#tools), [mandanten](https://werzingerma.github.io/#mandanten) | – | verfehlt |
| dev-045 | Einen Text als Liste von Zahlen darstellen | [n51](https://werzingerma.github.io/#n51), [n16](https://werzingerma.github.io/#n16) | – | verfehlt |
| dev-046 | Eine Gerade durch Messpunkte legen | [n26](https://werzingerma.github.io/#n26) | – | verfehlt |
| dev-047 | Kontaktdaten durch Platzhalter ersetzen | [pii](https://werzingerma.github.io/#pii) | – | verfehlt |
| dev-048 | Unbeschriftete Daten in Gruppen aufteilen | [n32](https://werzingerma.github.io/#n32) | – | verfehlt |
| dev-049 | Meine Gewichte springen immer über das Minimum | [n41](https://werzingerma.github.io/#n41), [n40](https://werzingerma.github.io/#n40) | – | verfehlt |
| dev-050 | Die Datenbank ist fertig, der Suchindex noch alt | [n10](https://werzingerma.github.io/#n10), [n12](https://werzingerma.github.io/#n12), [evals](https://werzingerma.github.io/#evals) | [evals](https://werzingerma.github.io/#evals) | 1 |
| dev-051 | Ein langes Handbuch in kleinere Abschnitte zerlegen | [n68](https://werzingerma.github.io/#n68) | – | verfehlt |
| dev-052 | Einen Fehler nach dem Wechsel des Kontos nachstellen | [kontext](https://werzingerma.github.io/#kontext), [mandanten](https://werzingerma.github.io/#mandanten) | [kontext](https://werzingerma.github.io/#kontext) | 1 |
| dev-053 | Eine Kamera meldet nur Änderungen der Helligkeit | [gesten](https://werzingerma.github.io/#gesten) | [gesten](https://werzingerma.github.io/#gesten) | 1 |
| dev-054 | Ich möchte eine frühere Trainingsrunde exakt nachvollziehen | [n91](https://werzingerma.github.io/#n91) | – | verfehlt |
| dev-055 | Der erste Durchlauf ist viel langsamer | [n87](https://werzingerma.github.io/#n87), [llm-bench](https://werzingerma.github.io/#llm-bench) | – | verfehlt |
| dev-056 | Der Assistent behauptet fertig zu sein, aber die Änderung fehlt | [evals](https://werzingerma.github.io/#evals), [n84](https://werzingerma.github.io/#n84) | – | verfehlt |
| dev-057 | Alten und neuen Dienst mit der gleichen Anfrage füttern | [migration](https://werzingerma.github.io/#migration) | – | verfehlt |
| dev-058 | Randm Forest | [n28](https://werzingerma.github.io/#n28) | – | verfehlt |
| dev-059 | Lernarte | [n41](https://werzingerma.github.io/#n41) | – | verfehlt |
| dev-060 | Overfiting | [n34](https://werzingerma.github.io/#n34) | – | verfehlt |
| dev-061 | Quantiesierung | [n61](https://werzingerma.github.io/#n61) | – | verfehlt |
| dev-062 | Kreuzvalidirung | [n25](https://werzingerma.github.io/#n25) | – | verfehlt |
| dev-063 | Embeddigns | [n51](https://werzingerma.github.io/#n51) | – | verfehlt |
| dev-064 | OpenTelemtry | [n93](https://werzingerma.github.io/#n93), [tracing](https://werzingerma.github.io/#tracing) | – | verfehlt |
| dev-065 | Mandantentrenung | [n95](https://werzingerma.github.io/#n95), [mandanten](https://werzingerma.github.io/#mandanten) | – | verfehlt |
| dev-066 | Regresion | [n26](https://werzingerma.github.io/#n26), [n27](https://werzingerma.github.io/#n27) | – | verfehlt |
| dev-067 | Backpropogation | [n40](https://werzingerma.github.io/#n40) | – | verfehlt |
| dev-068 | Machine Learning mit unbalanced classes | [n36](https://werzingerma.github.io/#n36) | – | verfehlt |
| dev-069 | Learning Rate zu hoch | [n41](https://werzingerma.github.io/#n41) | – | verfehlt |
| dev-070 | Feature Engineering für Tickets | [n24](https://werzingerma.github.io/#n24) | – | verfehlt |
| dev-071 | LLM lokal benchmarken | [llm-bench](https://werzingerma.github.io/#llm-bench) | – | verfehlt |
| dev-072 | Warum brauche ich einen Holdout beim Testing? | [n80](https://werzingerma.github.io/#n80), [n25](https://werzingerma.github.io/#n25) | – | verfehlt |
| dev-073 | JSON Schema für Quellen prüfen | [schema](https://werzingerma.github.io/#schema), [n66](https://werzingerma.github.io/#n66) | [schema](https://werzingerma.github.io/#schema) | 1 |
| dev-074 | Retrieval mit Keyword Search und Embeddings | [n67](https://werzingerma.github.io/#n67), [retrieval](https://werzingerma.github.io/#retrieval) | – | verfehlt |
| dev-075 | Wie funktioniert Early Stopping beim Training? | [n44](https://werzingerma.github.io/#n44) | – | verfehlt |
| dev-076 | Timeout beim Model Call | [tracing](https://werzingerma.github.io/#tracing), [n94](https://werzingerma.github.io/#n94) | – | verfehlt |
| dev-077 | Vektoren mit weniger Embedding Dimensions speichern | [vektoren](https://werzingerma.github.io/#vektoren) | – | verfehlt |
| dev-078 | Index | [n9](https://werzingerma.github.io/#n9), [n69](https://werzingerma.github.io/#n69), [n12](https://werzingerma.github.io/#n12) | [n69](https://werzingerma.github.io/#n69), [n68](https://werzingerma.github.io/#n68), [n9](https://werzingerma.github.io/#n9) | 1 |
| dev-079 | Cache | [n63](https://werzingerma.github.io/#n63), [kontext](https://werzingerma.github.io/#kontext), [mandanten](https://werzingerma.github.io/#mandanten) | [n63](https://werzingerma.github.io/#n63), [kontext](https://werzingerma.github.io/#kontext), [n87](https://werzingerma.github.io/#n87) | 1 |
| dev-080 | Gradient | [n21](https://werzingerma.github.io/#n21), [n40](https://werzingerma.github.io/#n40), [n43](https://werzingerma.github.io/#n43) | [n21](https://werzingerma.github.io/#n21), [n29](https://werzingerma.github.io/#n29), [n40](https://werzingerma.github.io/#n40) | 1 |
| dev-081 | Speicher | [n2](https://werzingerma.github.io/#n2), [n60](https://werzingerma.github.io/#n60), [vektoren](https://werzingerma.github.io/#vektoren) | [n2](https://werzingerma.github.io/#n2), [n56](https://werzingerma.github.io/#n56), [n60](https://werzingerma.github.io/#n60) | 1 |
| dev-082 | Agenten | [n72](https://werzingerma.github.io/#n72), [n73](https://werzingerma.github.io/#n73), [n74](https://werzingerma.github.io/#n74), [n84](https://werzingerma.github.io/#n84), [tools](https://werzingerma.github.io/#tools) | [n14](https://werzingerma.github.io/#n14), [n84](https://werzingerma.github.io/#n84), [n73](https://werzingerma.github.io/#n73) | 2 |
| dev-083 | Precision | [n36](https://werzingerma.github.io/#n36), [osws](https://werzingerma.github.io/#osws) | [n36](https://werzingerma.github.io/#n36), [osws](https://werzingerma.github.io/#osws) | 1 |
| dev-084 | Regression | [n26](https://werzingerma.github.io/#n26), [n27](https://werzingerma.github.io/#n27), [n76](https://werzingerma.github.io/#n76) | [n27](https://werzingerma.github.io/#n27), [n26](https://werzingerma.github.io/#n26), [n80](https://werzingerma.github.io/#n80) | 1 |
| dev-085 | Kontext | [n50](https://werzingerma.github.io/#n50), [n65](https://werzingerma.github.io/#n65), [kontext](https://werzingerma.github.io/#kontext) | [n50](https://werzingerma.github.io/#n50), [n97](https://werzingerma.github.io/#n97), [n63](https://werzingerma.github.io/#n63) | 1 |
| dev-086 | Suche | [n67](https://werzingerma.github.io/#n67), [rag-lab](https://werzingerma.github.io/#rag-lab), [retrieval](https://werzingerma.github.io/#retrieval), [n81](https://werzingerma.github.io/#n81) | [n67](https://werzingerma.github.io/#n67), [retrieval](https://werzingerma.github.io/#retrieval), [mcp](https://werzingerma.github.io/#mcp) | 1 |
| dev-087 | E17 | [rag-lab](https://werzingerma.github.io/#rag-lab), [mandanten](https://werzingerma.github.io/#mandanten), [tools](https://werzingerma.github.io/#tools), [n67](https://werzingerma.github.io/#n67) | [n67](https://werzingerma.github.io/#n67), [n72](https://werzingerma.github.io/#n72), [rag-lab](https://werzingerma.github.io/#rag-lab) | 1 |
| dev-088 | Wie viele Urlaubstage habe ich noch? | – | – | korrekt leer |
| dev-089 | Wie backe ich Sauerteigbrot? | – | – | korrekt leer |
| dev-090 | PDF bearbeiten | – | [tools](https://werzingerma.github.io/#tools) | Fehlalarm |
| dev-091 | Wie programmiere ich einen Schachcomputer in Java? | – | – | korrekt leer |
| dev-092 | Preise für die Lizenz von Exportsystem Nord | – | – | korrekt leer |
| dev-093 | Support Telefonnummer | – | [pii](https://werzingerma.github.io/#pii), [tools](https://werzingerma.github.io/#tools) | Fehlalarm |
| dev-094 | Angular Material | – | – | korrekt leer |
| dev-095 | Python installieren | – | – | korrekt leer |
| dev-096 | PostgreSQL auf FreeBSD installieren | – | – | korrekt leer |
| dev-097 | Welche Grafikkarte soll ich heute kaufen? | – | – | korrekt leer |
| dev-098 | GitHub Rechnung als PDF herunterladen | – | – | korrekt leer |
| dev-099 | Wie kündige ich mein Abo beim Fitnessstudio? | – | – | korrekt leer |
| dev-100 | Wetter morgen in Berlin | – | – | korrekt leer |
