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
| Logistische Regression | **[Logistische Regression](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#27-i-logistische-regression)** | **[Logistische Regression](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#27-i-logistische-regression)** | nein |
| Dropout | **[Dropout, Weight Decay und Early Stopping](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#44-e-dropout-weight-decay-und-early-stopping)** | **[Dropout, Weight Decay und Early Stopping](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#44-e-dropout-weight-decay-und-early-stopping)** | nein |
| LoRA | **[Fine-Tuning, LoRA und QLoRA](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#56-e-fine-tuning-lora-und-qlora)** | **[Fine-Tuning, LoRA und QLoRA](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#56-e-fine-tuning-lora-und-qlora)** | nein |
| Property-based Testing | **[Property-based Testing und Fuzzing](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#79-e-property-based-testing-und-fuzzing)** | **[Property-based Testing und Fuzzing](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#79-e-property-based-testing-und-fuzzing)** | nein |
| Tokenisierung | **[Tokenisierung und Kontextfenster](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#50-i-tokenisierung-und-kontextfenster)** | **[Tokenisierung und Kontextfenster](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#50-i-tokenisierung-und-kontextfenster)** | nein |
| MCP | **[Wann braucht meine Suche einen MCP-Adapter?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/mcp.md)** | **[Wann braucht meine Suche einen MCP-Adapter?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/mcp.md)** | nein |
| AdamW | **[SGD, Adam, AdamW und Batch Size](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#42-e-sgd-adam-adamw-und-batch-size)** | **[SGD, Adam, AdamW und Batch Size](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#42-e-sgd-adam-adamw-und-batch-size)** | nein |
| PCA | **[PCA und Dimensionsreduktion](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#33-i-pca-und-dimensionsreduktion)** | **[PCA und Dimensionsreduktion](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#33-i-pca-und-dimensionsreduktion)** | nein |
| Wie teile ich meine Daten vor dem Training auf? | **[Splits, Cross-Validation und Data Leakage](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#25-e-splits-cross-validation-und-data-leakage)** | **[Splits, Cross-Validation und Data Leakage](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#25-e-splits-cross-validation-und-data-leakage)** | nein |
| Wie kann ich prüfen, ob mein Test einen kaputten Vergleich bemerkt? | [Was ich in eine AGENTS.md schreiben würde](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/agents-md.md) | [Lokale LLMs vergleichen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#64-l-lokale-sprachmodelle-im-support-vergleichen) | ja |
| Wann lohnt sich ein zusätzlicher SQL-Index? | **[SQL, Datenmodelle und Indizes](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#9-e-sql-datenmodelle-und-indizes)** | **[SQL, Datenmodelle und Indizes](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#9-e-sql-datenmodelle-und-indizes)** | nein |
| Wie groß ist die Unsicherheit bei nur wenigen Testfällen? | – | **[Stichprobengröße und Unsicherheit](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/02.md#22-i-stichprobengröße-und-unsicherheit)** | ja |
| Wie funktioniert die Kettenregel beim Lernen? | **[Backpropagation und Gradient Descent](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#40-i-backpropagation-und-gradient-descent)** | **[Backpropagation und Gradient Descent](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#40-i-backpropagation-und-gradient-descent)** | nein |
| Wofür brauche ich einen MCP-Adapter? | **[Wann braucht meine Suche einen MCP-Adapter?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/mcp.md)** | **[Wann braucht meine Suche einen MCP-Adapter?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/mcp.md)** | ja |
| Was bedeutet das 95. Perzentil einer Antwortzeit? | **[Latenz, Durchsatz und Perzentile](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#86-i-latenz-durchsatz-und-perzentile)** | **[Latenz, Durchsatz und Perzentile](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#86-i-latenz-durchsatz-und-perzentile)** | ja |
| Was sollte am Ende einer langen Fehlersuche im Kontext bleiben? | **[Was nach einem langen Chat erhalten bleiben sollte](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/kontext.md)** | **[Was nach einem langen Chat erhalten bleiben sollte](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/kontext.md)** | ja |
| Warum betrifft ein Rollback nicht automatisch den externen Suchindex? | **[Transaktionen und Konsistenz](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#10-d-transaktionen-und-konsistenz)** | **[Transaktionen und Konsistenz](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#10-d-transaktionen-und-konsistenz)** | ja |
| Wie prüfe ich eine Antwort auf erfundene Behauptungen? | **[Halluzinationen und Unsicherheit](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#54-d-halluzinationen-und-unsicherheit)** | **[Halluzinationen und Unsicherheit](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#54-d-halluzinationen-und-unsicherheit)** | nein |
| Wie unterscheide ich ein festes Programm von einem Agenten? | **[Workflow oder Agent](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#72-i-workflow-oder-agent)** | [Wie viel Handbuch braucht ein Agent?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md) | ja |
| Warum darf kein API-Schlüssel im Frontend stehen? | [Fremden Code und Dokumentation lesen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#5-d-fremden-code-und-dokumentation-lesen) | [Fremden Code und Dokumentation lesen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#5-d-fremden-code-und-dokumentation-lesen) | ja |
| Mein Netz erkennt immer dieselbe Kante an verschiedenen Stellen | – | [Netzwerk, HTTP und REST](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#7-d-netzwerk-http-und-rest) | ja |
| Bei vielen Schichten kommt vorne kaum noch ein Lernsignal an | – | **[Initialisierung und stabile Gradienten](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#43-d-initialisierung-und-stabile-gradienten)** | ja |
| Der nächste Textbaustein soll zufällig ausgewählt werden | – | – | ja |
| Eine zweite Maskierung soll denselben Text zurückgeben | [Datenschutz vor dem LLM](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) | **[Property-based Testing und Fuzzing](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#79-e-property-based-testing-und-fuzzing)** | ja |
| Ich will nur einen Teil der Schichten auf die Grafikkarte legen | **[CPU, GPU und Offloading](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#62-e-cpu-gpu-und-offloading)** | **[CPU, GPU und Offloading](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#62-e-cpu-gpu-und-offloading)** | ja |
| Ein vollständiges Handbuch bei jeder Anfrage ist mir zu viel | **[Wie viel Handbuch braucht ein Agent?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md)** | **[Wie viel Handbuch braucht ein Agent?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md)** | nein |
| Zwei Größen verändern sich gemeinsam, aber was ist die Ursache? | [Mutation Testing](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#78-e-mutation-testing) | [Mutation Testing](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#78-e-mutation-testing) | ja |
| Der gleiche Text taucht beim Lernen und beim Bewerten auf | [Was ich in eine AGENTS.md schreiben würde](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/agents-md.md) | [Was ich in eine AGENTS.md schreiben würde](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/agents-md.md) | ja |
| Tokenisierng | – | **[Tokenisierung und Kontextfenster](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#50-i-tokenisierung-und-kontextfenster)** | ja |
| Gradint Boosting | **[Bagging, Gradient Boosting und XGBoost](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#29-d-bagging-gradient-boosting-und-xgboost)** | **[Bagging, Gradient Boosting und XGBoost](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#29-d-bagging-gradient-boosting-und-xgboost)** | nein |
| Aktivierungsfunktin | – | – | ja |
| Transaktonen | **[Transaktionen und Konsistenz](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#10-d-transaktionen-und-konsistenz)** | **[Transaktionen und Konsistenz](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#10-d-transaktionen-und-konsistenz)** | nein |
| Konfidenzintervalll | – | – | ja |
| Was bringt Weight Decay beim Training? | **[Dropout, Weight Decay und Early Stopping](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#44-e-dropout-weight-decay-und-early-stopping)** | **[Dropout, Weight Decay und Early Stopping](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#44-e-dropout-weight-decay-und-early-stopping)** | ja |
| Nearest Neighbors für neue Tickets | **[k-Nearest Neighbors und SVM](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#30-i-k-nearest-neighbors-und-svm)** | **[k-Nearest Neighbors und SVM](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#30-i-k-nearest-neighbors-und-svm)** | ja |
| Cloud API oder On-Premises betreiben | **[Lokal, On-Premises oder API](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#58-d-lokal-on-premises-oder-api)** | **[Lokal, On-Premises oder API](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/06.md#58-d-lokal-on-premises-oder-api)** | ja |
| Was ändert die Batch Size bei gleicher Zahl von Epochen? | **[SGD, Adam, AdamW und Batch Size](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#42-e-sgd-adam-adamw-und-batch-size)** | **[SGD, Adam, AdamW und Batch Size](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#42-e-sgd-adam-adamw-und-batch-size)** | ja |
| Angular Requests mit switchMap abbrechen | **[Angular und Spring Boot](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#8-d-angular-und-spring-boot)** | **[Angular und Spring Boot](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#8-d-angular-und-spring-boot)** | ja |
| Batch | **[SGD, Adam, AdamW und Batch Size](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#42-e-sgd-adam-adamw-und-batch-size)** | **[SGD, Adam, AdamW und Batch Size](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#42-e-sgd-adam-adamw-und-batch-size)** | nein |
| Versionierung | **[MLOps und Experiment-Tracking](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#91-d-mlops-und-experiment-tracking)** | **[MLOps und Experiment-Tracking](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#91-d-mlops-und-experiment-tracking)** | nein |
| Tests | **[Test Doubles, Snapshots und Nichtdeterminismus](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#77-d-test-doubles-snapshots-und-nichtdeterminismus)** | **[Test Doubles, Snapshots und Nichtdeterminismus](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/08.md#77-d-test-doubles-snapshots-und-nichtdeterminismus)** | nein |
| Gewichte | [SGD, Adam, AdamW und Batch Size](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#42-e-sgd-adam-adamw-und-batch-size) | [SGD, Adam, AdamW und Batch Size](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#42-e-sgd-adam-adamw-und-batch-size) | nein |
| Monitoring | – | – | ja |
| Wie lange ist mein Paket unterwegs? | – | – | ja |
| Wo beantrage ich einen neuen Reisepass? | – | – | ja |
| SQL Server Lizenzkosten | [Was nach einem langen Chat erhalten bleiben sollte](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/kontext.md) | [Was nach einem langen Chat erhalten bleiben sollte](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/kontext.md) | ja |
| Welche Version von Angular erscheint nächste Woche? | – | [Secrets und Software Supply Chain](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#98-d-secrets-und-software-supply-chain) | ja |
| Wie richte ich die Zweifaktoranmeldung auf GitHub ein? | [Wie dieses Portfolio funktioniert](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/plattform.md) | [Wie dieses Portfolio funktioniert](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/plattform.md) | ja |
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
