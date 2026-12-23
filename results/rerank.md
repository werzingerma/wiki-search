# Phase 08 · Re-Ranking

Die [Regeln](../reranking-plan.md) stehen vor der Auswertung fest. Eine Änderung zählt als Gewinn oder Verlust, wenn sich die Bewertung des ersten Treffers über die Grenze von zwei Relevanzpunkten bewegt. „Fragen“ zählt die Anfragen mit mindestens einem neu bewerteten Paar. Der Rechenaufwand der ersten Suche ist darin nicht enthalten.

Die Tabellen darunter zeigen jeden Wechsel auf Platz eins beim Sortieren der ersten fünf Treffer. Ein Strich in der letzten Spalte bedeutet, dass die Bewertung gleich bleibt. Die [Ranglisten und Einzelwerte](rerank.json) enthalten auch die unveränderten Fälle.

## Entwicklungsfragen

100 Anfragen. Bei 4 der 87 beantwortbaren Fragen fehlt eine passende Antwort unter den ersten fünf. Durch Umsortieren sind höchstens 83 richtige erste Treffer möglich.

| Variante | Platz 1 | Neu / verloren | MRR@5 | nDCG@5 | Recall@5 | Fehlalarme | Fragen | Paare |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Bisherige Liste | 77/87 | +0 / −0 | 0,915 | 0,837 | 0,817 | 1/13 | 0 | 0 |
| Erste drei | 80/87 | +4 / −1 | 0,932 | 0,850 | 0,817 | 1/13 | 57 | 158 |
| Erste fünf | 80/87 | +5 / −2 | 0,934 | 0,851 | 0,817 | 1/13 | 57 | 220 |
| Nur bei Fallback-Anfrage | 76/87 | +0 / −1 | 0,906 | 0,831 | 0,817 | 1/13 | 18 | 71 |

| Frage | Vorher | Nachher | Änderung |
| --- | --- | --- | --- |
| Wie viel Speicher braucht ein lokales Modell? | [Quantisierung und Dateiformate](https://werzingerma.github.io/#n61) | [VRAM-Rechner](https://werzingerma.github.io/#n60) | – |
| Wie verhindere ich doppelte Importe? | [Dokumentenimport mit n8n](https://werzingerma.github.io/#n75) | [Agenten-Evals](https://werzingerma.github.io/#n84) | – |
| Wie teste ich eine Suche ohne Sprachmodell? | [Lokale LLMs vergleichen](https://werzingerma.github.io/#llm-bench) | [Retrieval-Metriken](https://werzingerma.github.io/#n81) | Gewinn |
| Was bedeutet E17 bei Nord und Süd? | [Ein Fehlercode, zwei Kunden](https://werzingerma.github.io/#mandanten) | [Wie findet RAG die richtige Anleitung?](https://werzingerma.github.io/#rag-lab) | – |
| Wie finde ich Namen vor dem Aufruf eines Sprachmodells? | [Wie viel Handbuch braucht ein Agent?](https://werzingerma.github.io/#tools) | [Datenschutz vor dem LLM](https://werzingerma.github.io/#pii) | Gewinn |
| Warum ist eine gültige JSON-Antwort manchmal falsch? | [Strukturierte Antworten im Backend prüfen](https://werzingerma.github.io/#schema) | [Strukturierte Ausgaben und Schema-Prüfung](https://werzingerma.github.io/#n66) | – |
| Warum findet die Suche die Anleitung des falschen Kunden? | [Ein Fehlercode, zwei Kunden](https://werzingerma.github.io/#mandanten) | [Prompting, RAG oder Fine-Tuning](https://werzingerma.github.io/#n55) | Verlust |
| Was passiert beim Training, wenn die Schrittweite zu groß ist? | [CNNs und Bildverarbeitung](https://werzingerma.github.io/#n45) | [Learning Rate, Warm-up und Schedules](https://werzingerma.github.io/#n41) | Gewinn |
| Zwei Programme benutzen denselben Fehlercode | [Ein Fehlercode, zwei Kunden](https://werzingerma.github.io/#mandanten) | [Wie findet RAG die richtige Anleitung?](https://werzingerma.github.io/#rag-lab) | – |
| Die Datenbank ist fertig, der Suchindex noch alt | [Den Zustand nach dem Agentenlauf prüfen](https://werzingerma.github.io/#evals) | [Transaktionen und Konsistenz](https://werzingerma.github.io/#n10) | – |
| Ein langes Handbuch in kleinere Abschnitte zerlegen | [Wie klein dürfen Suchvektoren sein?](https://werzingerma.github.io/#vektoren) | [Chunking, Overlap, Top-k und Re-Ranking](https://werzingerma.github.io/#n68) | Gewinn |
| Timeout beim Model Call | [Wo bleibt die Antwortzeit?](https://werzingerma.github.io/#tracing) | [Timeouts, Retries, Rate Limits und Fallbacks](https://werzingerma.github.io/#n94) | – |
| Index | [Vektordatenbanken und Indexierung](https://werzingerma.github.io/#n69) | [SQL, Datenmodelle und Indizes](https://werzingerma.github.io/#n9) | – |
| Gradient | [Initialisierung und stabile Gradienten](https://werzingerma.github.io/#n43) | [Ableitung, Gradient und Kettenregel](https://werzingerma.github.io/#n21) | – |
| Agenten | [Coding-Agenten und Code Review](https://werzingerma.github.io/#n14) | [Agentensteuerung und Memory](https://werzingerma.github.io/#n73) | Gewinn |
| Regression | [Logistische Regression](https://werzingerma.github.io/#n27) | [Golden Sets, Holdout und Regressions-Evals](https://werzingerma.github.io/#n80) | Verlust |
| Suche | [Volltextsuche, Vektoren und hybride Suche](https://werzingerma.github.io/#n67) | [Wie findet RAG die richtige Anleitung?](https://werzingerma.github.io/#rag-lab) | – |

## Regression aus Phase 07

50 Anfragen. Bei 7 der 43 beantwortbaren Fragen fehlt eine passende Antwort unter den ersten fünf. Durch Umsortieren sind höchstens 36 richtige erste Treffer möglich.

| Variante | Platz 1 | Neu / verloren | MRR@5 | nDCG@5 | Recall@5 | Fehlalarme | Fragen | Paare |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Bisherige Liste | 32/43 | +0 / −0 | 0,781 | 0,731 | 0,729 | 3/7 | 0 | 0 |
| Erste drei | 33/43 | +3 / −2 | 0,793 | 0,744 | 0,729 | 3/7 | 23 | 62 |
| Erste fünf | 33/43 | +2 / −1 | 0,795 | 0,741 | 0,729 | 3/7 | 23 | 80 |
| Nur bei Fallback-Anfrage | 34/43 | +2 / −0 | 0,808 | 0,750 | 0,729 | 3/7 | 16 | 50 |

| Frage | Vorher | Nachher | Änderung |
| --- | --- | --- | --- |
| MCP | [Wann braucht meine Suche einen MCP-Adapter?](https://werzingerma.github.io/#mcp) | [Function Calling, MCP und Agent Skills](https://werzingerma.github.io/#n71) | – |
| Wie teile ich meine Daten vor dem Training auf? | [Splits, Cross-Validation und Data Leakage](https://werzingerma.github.io/#n25) | [Hyperparameter und Modellwahl](https://werzingerma.github.io/#n37) | – |
| Wie kann ich prüfen, ob mein Test einen kaputten Vergleich bemerkt? | [Lokale LLMs vergleichen](https://werzingerma.github.io/#llm-bench) | [Alte und neue API mit denselben Anfragen prüfen](https://werzingerma.github.io/#migration) | – |
| Wie prüfe ich eine Antwort auf erfundene Behauptungen? | [Halluzinationen und Unsicherheit](https://werzingerma.github.io/#n54) | [RAG-Antwortqualität](https://werzingerma.github.io/#n82) | – |
| Wie unterscheide ich ein festes Programm von einem Agenten? | [Wie viel Handbuch braucht ein Agent?](https://werzingerma.github.io/#tools) | [Den Zustand nach dem Agentenlauf prüfen](https://werzingerma.github.io/#evals) | – |
| Mein Netz erkennt immer dieselbe Kante an verschiedenen Stellen | [Netzwerk, HTTP und REST](https://werzingerma.github.io/#n7) | [CNNs und Bildverarbeitung](https://werzingerma.github.io/#n45) | Gewinn |
| Ein vollständiges Handbuch bei jeder Anfrage ist mir zu viel | [Wie viel Handbuch braucht ein Agent?](https://werzingerma.github.io/#tools) | [KV-Cache, Batching und Streaming](https://werzingerma.github.io/#n63) | Verlust |
| Der gleiche Text taucht beim Lernen und beim Bewerten auf | [Was ich in eine AGENTS.md schreiben würde](https://werzingerma.github.io/#agents-md) | [Splits, Cross-Validation und Data Leakage](https://werzingerma.github.io/#n25) | Gewinn |
| Tests | [Test Doubles, Snapshots und Nichtdeterminismus](https://werzingerma.github.io/#n77) | [Testpyramide, TDD und Regressionstests](https://werzingerma.github.io/#n76) | – |
| Gewichte | [SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42) | [Neuron, MLP und Forward Pass](https://werzingerma.github.io/#n38) | – |

## Neue synthetische Gegenprobe

30 Anfragen. Bei 4 der 24 beantwortbaren Fragen fehlt eine passende Antwort unter den ersten fünf. Durch Umsortieren sind höchstens 20 richtige erste Treffer möglich.

| Variante | Platz 1 | Neu / verloren | MRR@5 | nDCG@5 | Recall@5 | Fehlalarme | Fragen | Paare |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Bisherige Liste | 19/24 | +0 / −0 | 0,813 | 0,793 | 0,813 | 2/6 | 0 | 0 |
| Erste drei | 20/24 | +1 / −0 | 0,833 | 0,808 | 0,813 | 2/6 | 13 | 33 |
| Erste fünf | 20/24 | +1 / −0 | 0,833 | 0,808 | 0,813 | 2/6 | 13 | 41 |
| Nur bei Fallback-Anfrage | 20/24 | +1 / −0 | 0,833 | 0,808 | 0,813 | 2/6 | 13 | 41 |

| Frage | Vorher | Nachher | Änderung |
| --- | --- | --- | --- |
| Warum ist eine fehlende Antwortzeit etwas anderes als null Sekunden? | [Wo bleibt die Antwortzeit?](https://werzingerma.github.io/#tracing) | [Datenqualität und Feature Engineering](https://werzingerma.github.io/#n24) | Gewinn |
