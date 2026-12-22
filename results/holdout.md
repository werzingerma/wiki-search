# Phase 07 · Abschlussmessung

Es gelten der [vorher festgelegte Plan](../evaluation-plan.md) und die [Bewertungen](../data/holdout.tsv) für 113 Dokumente. Die [Rohdaten](holdout.json) enthalten die Ranglisten beider Ansichten. Der [Projektbericht](../report.md) erklärt die wichtigsten Änderungen.

## Hauptvergleich in der Vollsuche

Für die reine Modellsuche und den Fallback verwende ich EmbeddingGemma ab 0,422. Die Spalte „Modell“ zählt die Anfragen, für die das Verfahren eine Einbettung benötigt. Für die Messung liegen alle Vektoren vor.

| Verfahren | Platz 1 | Fehlalarme | Modell | Recall@5 | MRR@5 | nDCG@5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ursprüngliche Suche | 11/43 | 0/7 | 0/50 | 0,243 | 0,262 | 0,248 |
| Wortsuche | 29/43 | 2/7 | 0/50 | 0,613 | 0,692 | 0,638 |
| EmbeddingGemma | 29/43 | 1/7 | 50/50 | 0,624 | 0,694 | 0,638 |
| Hybrid mit Fallback | 32/43 | 3/7 | 31/50 | 0,729 | 0,781 | 0,731 |

Der Fallback gewinnt gegenüber der Wortsuche 4 richtige erste Treffer und verliert 1.

## Erster Treffer nach Kategorie

| Gruppe | Ursprüngliche Suche | Wortsuche | EmbeddingGemma | Hybrid mit Fallback |
| --- | ---: | ---: | ---: | ---: |
| Fachbegriffe | 8/8 | 8/8 | 8/8 | 8/8 |
| Fragen | 0/12 | 9/12 | 9/12 | 9/12 |
| Umschreibungen | 0/8 | 2/8 | 4/8 | 4/8 |
| Tippfehler | 0/5 | 2/5 | 2/5 | 3/5 |
| Deutsch und Englisch | 1/5 | 5/5 | 5/5 | 5/5 |
| Mehrdeutige Begriffe | 2/5 | 3/5 | 1/5 | 3/5 |
| Ohne Antwort (Fehlalarme) | 0/7 | 2/7 | 1/7 | 3/7 |

## Alle 50 Fragen in der Vollsuche

Fett markierte Treffer erreichen mindestens zwei Relevanzpunkte. Ein Strich steht für eine leere Liste. „Aufruf“ gilt für den Fallback.

| Frage | Wortsuche | Fallback | Aufruf |
| --- | --- | --- | --- |
| Logistische Regression | **[Logistische Regression](https://werzingerma.github.io/#n27)** | **[Logistische Regression](https://werzingerma.github.io/#n27)** | nein |
| Dropout | **[Dropout, Weight Decay und Early Stopping](https://werzingerma.github.io/#n44)** | **[Dropout, Weight Decay und Early Stopping](https://werzingerma.github.io/#n44)** | nein |
| LoRA | **[Fine-Tuning, LoRA und QLoRA](https://werzingerma.github.io/#n56)** | **[Fine-Tuning, LoRA und QLoRA](https://werzingerma.github.io/#n56)** | nein |
| Property-based Testing | **[Property-based Testing und Fuzzing](https://werzingerma.github.io/#n79)** | **[Property-based Testing und Fuzzing](https://werzingerma.github.io/#n79)** | nein |
| Tokenisierung | **[Tokenisierung und Kontextfenster](https://werzingerma.github.io/#n50)** | **[Tokenisierung und Kontextfenster](https://werzingerma.github.io/#n50)** | nein |
| MCP | **[Wann braucht meine Suche einen MCP-Adapter?](https://werzingerma.github.io/#mcp)** | **[Wann braucht meine Suche einen MCP-Adapter?](https://werzingerma.github.io/#mcp)** | nein |
| AdamW | **[SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42)** | **[SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42)** | nein |
| PCA | **[PCA und Dimensionsreduktion](https://werzingerma.github.io/#n33)** | **[PCA und Dimensionsreduktion](https://werzingerma.github.io/#n33)** | nein |
| Wie teile ich meine Daten vor dem Training auf? | **[Splits, Cross-Validation und Data Leakage](https://werzingerma.github.io/#n25)** | **[Splits, Cross-Validation und Data Leakage](https://werzingerma.github.io/#n25)** | nein |
| Wie kann ich prüfen, ob mein Test einen kaputten Vergleich bemerkt? | [Was ich in eine AGENTS.md schreiben würde](https://werzingerma.github.io/#agents-md) | [Lokale LLMs vergleichen](https://werzingerma.github.io/#llm-bench) | ja |
| Wann lohnt sich ein zusätzlicher SQL-Index? | **[SQL, Datenmodelle und Indizes](https://werzingerma.github.io/#n9)** | **[SQL, Datenmodelle und Indizes](https://werzingerma.github.io/#n9)** | nein |
| Wie groß ist die Unsicherheit bei nur wenigen Testfällen? | – | **[Stichprobengröße und Unsicherheit](https://werzingerma.github.io/#n22)** | ja |
| Wie funktioniert die Kettenregel beim Lernen? | **[Backpropagation und Gradient Descent](https://werzingerma.github.io/#n40)** | **[Backpropagation und Gradient Descent](https://werzingerma.github.io/#n40)** | nein |
| Wofür brauche ich einen MCP-Adapter? | **[Wann braucht meine Suche einen MCP-Adapter?](https://werzingerma.github.io/#mcp)** | **[Wann braucht meine Suche einen MCP-Adapter?](https://werzingerma.github.io/#mcp)** | ja |
| Was bedeutet das 95. Perzentil einer Antwortzeit? | **[Latenz, Durchsatz und Perzentile](https://werzingerma.github.io/#n86)** | **[Latenz, Durchsatz und Perzentile](https://werzingerma.github.io/#n86)** | ja |
| Was sollte am Ende einer langen Fehlersuche im Kontext bleiben? | **[Was nach einem langen Chat erhalten bleiben sollte](https://werzingerma.github.io/#kontext)** | **[Was nach einem langen Chat erhalten bleiben sollte](https://werzingerma.github.io/#kontext)** | ja |
| Warum betrifft ein Rollback nicht automatisch den externen Suchindex? | **[Transaktionen und Konsistenz](https://werzingerma.github.io/#n10)** | **[Transaktionen und Konsistenz](https://werzingerma.github.io/#n10)** | ja |
| Wie prüfe ich eine Antwort auf erfundene Behauptungen? | **[Halluzinationen und Unsicherheit](https://werzingerma.github.io/#n54)** | **[Halluzinationen und Unsicherheit](https://werzingerma.github.io/#n54)** | nein |
| Wie unterscheide ich ein festes Programm von einem Agenten? | **[Workflow oder Agent](https://werzingerma.github.io/#n72)** | [Wie viel Handbuch braucht ein Agent?](https://werzingerma.github.io/#tools) | ja |
| Warum darf kein API-Schlüssel im Frontend stehen? | [Fremden Code und Dokumentation lesen](https://werzingerma.github.io/#n5) | [Fremden Code und Dokumentation lesen](https://werzingerma.github.io/#n5) | ja |
| Mein Netz erkennt immer dieselbe Kante an verschiedenen Stellen | – | [Netzwerk, HTTP und REST](https://werzingerma.github.io/#n7) | ja |
| Bei vielen Schichten kommt vorne kaum noch ein Lernsignal an | – | **[Initialisierung und stabile Gradienten](https://werzingerma.github.io/#n43)** | ja |
| Der nächste Textbaustein soll zufällig ausgewählt werden | – | – | ja |
| Eine zweite Maskierung soll denselben Text zurückgeben | [Datenschutz vor dem LLM](https://werzingerma.github.io/#pii) | **[Property-based Testing und Fuzzing](https://werzingerma.github.io/#n79)** | ja |
| Ich will nur einen Teil der Schichten auf die Grafikkarte legen | **[CPU, GPU und Offloading](https://werzingerma.github.io/#n62)** | **[CPU, GPU und Offloading](https://werzingerma.github.io/#n62)** | ja |
| Ein vollständiges Handbuch bei jeder Anfrage ist mir zu viel | **[Wie viel Handbuch braucht ein Agent?](https://werzingerma.github.io/#tools)** | **[Wie viel Handbuch braucht ein Agent?](https://werzingerma.github.io/#tools)** | nein |
| Zwei Größen verändern sich gemeinsam, aber was ist die Ursache? | [Mutation Testing](https://werzingerma.github.io/#n78) | [Mutation Testing](https://werzingerma.github.io/#n78) | ja |
| Der gleiche Text taucht beim Lernen und beim Bewerten auf | [Was ich in eine AGENTS.md schreiben würde](https://werzingerma.github.io/#agents-md) | [Was ich in eine AGENTS.md schreiben würde](https://werzingerma.github.io/#agents-md) | ja |
| Tokenisierng | – | **[Tokenisierung und Kontextfenster](https://werzingerma.github.io/#n50)** | ja |
| Gradint Boosting | **[Bagging, Gradient Boosting und XGBoost](https://werzingerma.github.io/#n29)** | **[Bagging, Gradient Boosting und XGBoost](https://werzingerma.github.io/#n29)** | nein |
| Aktivierungsfunktin | – | – | ja |
| Transaktonen | **[Transaktionen und Konsistenz](https://werzingerma.github.io/#n10)** | **[Transaktionen und Konsistenz](https://werzingerma.github.io/#n10)** | nein |
| Konfidenzintervalll | – | – | ja |
| Was bringt Weight Decay beim Training? | **[Dropout, Weight Decay und Early Stopping](https://werzingerma.github.io/#n44)** | **[Dropout, Weight Decay und Early Stopping](https://werzingerma.github.io/#n44)** | ja |
| Nearest Neighbors für neue Tickets | **[k-Nearest Neighbors und SVM](https://werzingerma.github.io/#n30)** | **[k-Nearest Neighbors und SVM](https://werzingerma.github.io/#n30)** | ja |
| Cloud API oder On-Premises betreiben | **[Lokal, On-Premises oder API](https://werzingerma.github.io/#n58)** | **[Lokal, On-Premises oder API](https://werzingerma.github.io/#n58)** | ja |
| Was ändert die Batch Size bei gleicher Zahl von Epochen? | **[SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42)** | **[SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42)** | ja |
| Angular Requests mit switchMap abbrechen | **[Angular und Spring Boot](https://werzingerma.github.io/#n8)** | **[Angular und Spring Boot](https://werzingerma.github.io/#n8)** | ja |
| Batch | **[SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42)** | **[SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42)** | nein |
| Versionierung | **[MLOps und Experiment-Tracking](https://werzingerma.github.io/#n91)** | **[MLOps und Experiment-Tracking](https://werzingerma.github.io/#n91)** | nein |
| Tests | **[Test Doubles, Snapshots und Nichtdeterminismus](https://werzingerma.github.io/#n77)** | **[Test Doubles, Snapshots und Nichtdeterminismus](https://werzingerma.github.io/#n77)** | nein |
| Gewichte | [SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42) | [SGD, Adam, AdamW und Batch Size](https://werzingerma.github.io/#n42) | nein |
| Monitoring | – | – | ja |
| Wie lange ist mein Paket unterwegs? | – | – | ja |
| Wo beantrage ich einen neuen Reisepass? | – | – | ja |
| SQL Server Lizenzkosten | [Was nach einem langen Chat erhalten bleiben sollte](https://werzingerma.github.io/#kontext) | [Was nach einem langen Chat erhalten bleiben sollte](https://werzingerma.github.io/#kontext) | ja |
| Welche Version von Angular erscheint nächste Woche? | – | [Secrets und Software Supply Chain](https://werzingerma.github.io/#n98) | ja |
| Wie richte ich die Zweifaktoranmeldung auf GitHub ein? | [Wie dieses Portfolio funktioniert](https://werzingerma.github.io/#plattform) | [Wie dieses Portfolio funktioniert](https://werzingerma.github.io/#plattform) | ja |
| Handbuch für meine Waschmaschine | – | – | ja |
| Kann ich eine Word-Datei digital unterschreiben? | – | – | ja |

## Weitere Vergleiche

Die Namen entsprechen den Schlüsseln in der JSON-Datei. raw lässt jeden Modelltreffer zu. standard verwendet die Grenze aus Phase 03, strict die strengere aus Phase 04. Die Prozentzahl bei weighted gibt das Wortgewicht an. empty ruft das Modell nur bei leerer Wortliste auf.

| Modell | standard | strict |
| --- | ---: | ---: |
| e5 | 0,866 | 0,867 |
| gemma | 0,410 | 0,422 |
| minilm | 0,501 | 0,566 |

### Vollsuche

| Verfahren | Platz 1 | Fehlalarme | Modell | Recall@5 | MRR@5 | nDCG@5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ursprüngliche Suche | 11/43 | 0/7 | 0/50 | 0,243 | 0,262 | 0,248 |
| normalized | 11/43 | 0/7 | 0/50 | 0,243 | 0,264 | 0,248 |
| fuzzy | 15/43 | 0/7 | 0/50 | 0,324 | 0,357 | 0,337 |
| stems | 18/43 | 0/7 | 0/50 | 0,371 | 0,424 | 0,382 |
| synonyms | 18/43 | 0/7 | 0/50 | 0,371 | 0,424 | 0,382 |
| Wortsuche | 29/43 | 2/7 | 0/50 | 0,613 | 0,692 | 0,638 |
| e5.raw | 26/43 | 7/7 | 50/50 | 0,690 | 0,683 | 0,663 |
| e5.standard.semantic | 10/43 | 0/7 | 50/50 | 0,186 | 0,233 | 0,213 |
| e5.standard.rrf | 29/43 | 2/7 | 50/50 | 0,613 | 0,692 | 0,638 |
| e5.standard.weighted25 | 28/43 | 2/7 | 50/50 | 0,613 | 0,680 | 0,630 |
| e5.standard.weighted50 | 29/43 | 2/7 | 50/50 | 0,613 | 0,692 | 0,638 |
| e5.standard.weighted75 | 29/43 | 2/7 | 50/50 | 0,613 | 0,692 | 0,638 |
| e5.standard.empty | 29/43 | 2/7 | 13/50 | 0,613 | 0,692 | 0,638 |
| e5.standard.fallback | 28/43 | 2/7 | 31/50 | 0,613 | 0,680 | 0,630 |
| e5.strict.semantic | 9/43 | 0/7 | 50/50 | 0,163 | 0,209 | 0,190 |
| e5.strict.rrf | 29/43 | 2/7 | 50/50 | 0,613 | 0,692 | 0,638 |
| e5.strict.weighted25 | 29/43 | 2/7 | 50/50 | 0,613 | 0,692 | 0,638 |
| e5.strict.weighted50 | 29/43 | 2/7 | 50/50 | 0,613 | 0,692 | 0,638 |
| e5.strict.weighted75 | 29/43 | 2/7 | 50/50 | 0,613 | 0,692 | 0,638 |
| e5.strict.empty | 29/43 | 2/7 | 13/50 | 0,613 | 0,692 | 0,638 |
| e5.strict.fallback | 29/43 | 2/7 | 31/50 | 0,613 | 0,692 | 0,638 |
| gemma.raw | 34/43 | 7/7 | 50/50 | 0,804 | 0,839 | 0,795 |
| gemma.standard.semantic | 31/43 | 1/7 | 50/50 | 0,652 | 0,740 | 0,669 |
| gemma.standard.rrf | 32/43 | 3/7 | 50/50 | 0,756 | 0,781 | 0,754 |
| gemma.standard.weighted25 | 32/43 | 3/7 | 50/50 | 0,748 | 0,781 | 0,740 |
| gemma.standard.weighted50 | 32/43 | 3/7 | 50/50 | 0,756 | 0,781 | 0,753 |
| gemma.standard.weighted75 | 32/43 | 3/7 | 50/50 | 0,756 | 0,781 | 0,749 |
| gemma.standard.empty | 32/43 | 3/7 | 13/50 | 0,706 | 0,773 | 0,722 |
| gemma.standard.fallback | 32/43 | 3/7 | 31/50 | 0,741 | 0,777 | 0,731 |
| EmbeddingGemma | 29/43 | 1/7 | 50/50 | 0,624 | 0,694 | 0,638 |
| gemma.strict.rrf | 32/43 | 3/7 | 50/50 | 0,745 | 0,785 | 0,751 |
| gemma.strict.weighted25 | 32/43 | 3/7 | 50/50 | 0,745 | 0,785 | 0,744 |
| gemma.strict.weighted50 | 32/43 | 3/7 | 50/50 | 0,745 | 0,785 | 0,751 |
| gemma.strict.weighted75 | 32/43 | 3/7 | 50/50 | 0,745 | 0,781 | 0,746 |
| gemma.strict.empty | 32/43 | 3/7 | 13/50 | 0,706 | 0,773 | 0,722 |
| Hybrid mit Fallback | 32/43 | 3/7 | 31/50 | 0,729 | 0,781 | 0,731 |
| minilm.raw | 24/43 | 7/7 | 50/50 | 0,591 | 0,602 | 0,556 |
| minilm.standard.semantic | 21/43 | 1/7 | 50/50 | 0,432 | 0,501 | 0,440 |
| minilm.standard.rrf | 30/43 | 2/7 | 50/50 | 0,694 | 0,738 | 0,694 |
| minilm.standard.weighted25 | 28/43 | 2/7 | 50/50 | 0,624 | 0,673 | 0,628 |
| minilm.standard.weighted50 | 30/43 | 2/7 | 50/50 | 0,659 | 0,727 | 0,674 |
| minilm.standard.weighted75 | 31/43 | 2/7 | 50/50 | 0,694 | 0,746 | 0,697 |
| minilm.standard.empty | 31/43 | 2/7 | 13/50 | 0,659 | 0,738 | 0,684 |
| minilm.standard.fallback | 29/43 | 2/7 | 31/50 | 0,648 | 0,693 | 0,650 |
| minilm.strict.semantic | 13/43 | 0/7 | 50/50 | 0,268 | 0,307 | 0,276 |
| minilm.strict.rrf | 31/43 | 2/7 | 50/50 | 0,659 | 0,738 | 0,685 |
| minilm.strict.weighted25 | 27/43 | 2/7 | 50/50 | 0,659 | 0,672 | 0,644 |
| minilm.strict.weighted50 | 31/43 | 2/7 | 50/50 | 0,659 | 0,733 | 0,681 |
| minilm.strict.weighted75 | 31/43 | 2/7 | 50/50 | 0,659 | 0,738 | 0,684 |
| minilm.strict.empty | 31/43 | 2/7 | 13/50 | 0,659 | 0,738 | 0,684 |
| minilm.strict.fallback | 28/43 | 2/7 | 31/50 | 0,659 | 0,681 | 0,646 |

### Startseite

| Verfahren | Platz 1 | Fehlalarme | Modell | Recall@3 | MRR@3 | nDCG@3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ursprüngliche Suche | 11/43 | 0/7 | 0/50 | 0,238 | 0,256 | 0,245 |
| normalized | 11/43 | 0/7 | 0/50 | 0,243 | 0,264 | 0,253 |
| fuzzy | 15/43 | 0/7 | 0/50 | 0,324 | 0,357 | 0,341 |
| stems | 18/43 | 0/7 | 0/50 | 0,355 | 0,419 | 0,376 |
| synonyms | 18/43 | 0/7 | 0/50 | 0,355 | 0,419 | 0,376 |
| Wortsuche | 29/43 | 2/7 | 0/50 | 0,588 | 0,686 | 0,628 |
| e5.raw | 26/43 | 7/7 | 50/50 | 0,669 | 0,678 | 0,658 |
| e5.standard.semantic | 10/43 | 0/7 | 50/50 | 0,186 | 0,233 | 0,213 |
| e5.standard.rrf | 29/43 | 2/7 | 50/50 | 0,588 | 0,686 | 0,628 |
| e5.standard.weighted25 | 28/43 | 2/7 | 50/50 | 0,588 | 0,674 | 0,620 |
| e5.standard.weighted50 | 29/43 | 2/7 | 50/50 | 0,588 | 0,686 | 0,628 |
| e5.standard.weighted75 | 29/43 | 2/7 | 50/50 | 0,588 | 0,686 | 0,628 |
| e5.standard.empty | 29/43 | 2/7 | 13/50 | 0,588 | 0,686 | 0,628 |
| e5.standard.fallback | 28/43 | 2/7 | 31/50 | 0,588 | 0,674 | 0,620 |
| e5.strict.semantic | 9/43 | 0/7 | 50/50 | 0,163 | 0,209 | 0,190 |
| e5.strict.rrf | 29/43 | 2/7 | 50/50 | 0,588 | 0,686 | 0,628 |
| e5.strict.weighted25 | 29/43 | 2/7 | 50/50 | 0,588 | 0,686 | 0,628 |
| e5.strict.weighted50 | 29/43 | 2/7 | 50/50 | 0,588 | 0,686 | 0,628 |
| e5.strict.weighted75 | 29/43 | 2/7 | 50/50 | 0,588 | 0,686 | 0,628 |
| e5.strict.empty | 29/43 | 2/7 | 13/50 | 0,588 | 0,686 | 0,628 |
| e5.strict.fallback | 29/43 | 2/7 | 31/50 | 0,588 | 0,686 | 0,628 |
| gemma.raw | 34/43 | 7/7 | 50/50 | 0,761 | 0,833 | 0,784 |
| gemma.standard.semantic | 31/43 | 1/7 | 50/50 | 0,633 | 0,740 | 0,666 |
| gemma.standard.rrf | 32/43 | 3/7 | 50/50 | 0,731 | 0,775 | 0,747 |
| gemma.standard.weighted25 | 32/43 | 3/7 | 50/50 | 0,723 | 0,775 | 0,733 |
| gemma.standard.weighted50 | 32/43 | 3/7 | 50/50 | 0,731 | 0,775 | 0,746 |
| gemma.standard.weighted75 | 32/43 | 3/7 | 50/50 | 0,723 | 0,775 | 0,736 |
| gemma.standard.empty | 32/43 | 3/7 | 13/50 | 0,681 | 0,767 | 0,712 |
| gemma.standard.fallback | 32/43 | 3/7 | 31/50 | 0,704 | 0,771 | 0,718 |
| EmbeddingGemma | 29/43 | 1/7 | 50/50 | 0,616 | 0,694 | 0,636 |
| gemma.strict.rrf | 32/43 | 3/7 | 50/50 | 0,731 | 0,779 | 0,747 |
| gemma.strict.weighted25 | 32/43 | 3/7 | 50/50 | 0,723 | 0,779 | 0,734 |
| gemma.strict.weighted50 | 32/43 | 3/7 | 50/50 | 0,731 | 0,779 | 0,747 |
| gemma.strict.weighted75 | 32/43 | 3/7 | 50/50 | 0,723 | 0,775 | 0,736 |
| gemma.strict.empty | 32/43 | 3/7 | 13/50 | 0,681 | 0,767 | 0,712 |
| Hybrid mit Fallback | 32/43 | 3/7 | 31/50 | 0,704 | 0,775 | 0,721 |
| minilm.raw | 24/43 | 7/7 | 50/50 | 0,562 | 0,593 | 0,542 |
| minilm.standard.semantic | 21/43 | 1/7 | 50/50 | 0,420 | 0,496 | 0,437 |
| minilm.standard.rrf | 31/43 | 2/7 | 50/50 | 0,672 | 0,744 | 0,695 |
| minilm.standard.weighted25 | 27/43 | 2/7 | 50/50 | 0,579 | 0,640 | 0,595 |
| minilm.standard.weighted50 | 31/43 | 2/7 | 50/50 | 0,637 | 0,733 | 0,673 |
| minilm.standard.weighted75 | 31/43 | 2/7 | 50/50 | 0,677 | 0,740 | 0,693 |
| minilm.standard.empty | 31/43 | 2/7 | 13/50 | 0,634 | 0,733 | 0,674 |
| minilm.standard.fallback | 29/43 | 2/7 | 31/50 | 0,611 | 0,682 | 0,633 |
| minilm.strict.semantic | 13/43 | 0/7 | 50/50 | 0,257 | 0,302 | 0,272 |
| minilm.strict.rrf | 31/43 | 2/7 | 50/50 | 0,634 | 0,733 | 0,677 |
| minilm.strict.weighted25 | 26/43 | 2/7 | 50/50 | 0,576 | 0,632 | 0,597 |
| minilm.strict.weighted50 | 31/43 | 2/7 | 50/50 | 0,611 | 0,721 | 0,662 |
| minilm.strict.weighted75 | 31/43 | 2/7 | 50/50 | 0,634 | 0,733 | 0,674 |
| minilm.strict.empty | 31/43 | 2/7 | 13/50 | 0,634 | 0,733 | 0,674 |
| minilm.strict.fallback | 28/43 | 2/7 | 31/50 | 0,576 | 0,659 | 0,609 |
