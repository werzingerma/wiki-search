# Phase 08 · Versuchsplan vor dem ersten Lauf

Ich nehme die fünf ersten Dokumente der Vollsuche aus [Phase 07](https://github.com/werzingerma/wiki-search/tree/1784427ff78b719b5c9af9baa7d870e199209736). Die Ausgangsliste ist der Fallback mit EmbeddingGemma ab 0,422. Bei weniger als fünf Treffern bleibt die Liste kürzer.

- Hauptvergleich ist die unveränderte Reihenfolge gegen die Neusortierung aller vorhandenen ersten fünf Treffer. Bei weniger als zwei Treffern überspringe ich die zweite Stufe.
- Zusätzlich sortiere ich nur die ersten drei Plätze oder nur bei Fragen, bei denen der Fallback einen Modellvektor anfordert. Bei gleichem Wert hat die bisherige Reihenfolge Vorrang.
- Ich verwende den [mehrsprachigen MiniLM Cross-Encoder](https://huggingface.co/cross-encoder/mmarco-mMiniLMv2-L12-H384-v1) mit [festen Dateien](semantic/reranker.json). Eingabe ist die Frage zusammen mit Titel und Artikelanfang, zusammen maximal 256 Tokens. Der rohe Modellwert entscheidet absteigend. Es gibt keine nachträgliche Schwelle. Die Stufe darf weder Treffer ergänzen noch entfernen.
- Ich zähle richtige erste Treffer, Gewinne und Verluste gegenüber dem Fallback, MRR@5, nDCG@5, mögliche richtige erste Treffer in der Kandidatenliste und den Aufwand in Textpaaren. Recall@5 und die Zahl der Fehlalarme müssen unverändert bleiben.

Die 100 Entwicklungsfragen und die 50 bereits ausgewerteten Abschlussfragen bleiben getrennt. Die Agentenfrage aus dem Abschlusstest ist der Anlass des Versuchs. Sie ist kein neuer Test. Für eine zusätzliche Gegenprobe habe ich [30 neue Beispiele](data/probe.tsv) anhand der Artikel formuliert. Die 24 beantwortbaren und sechs unbeantwortbaren Fragen sind synthetisch und keine unabhängigen Nutzerdaten. Ich lege die Urteile vor der Berechnung fest. Keine der Messungen ändert automatisch die Live-Suche.
