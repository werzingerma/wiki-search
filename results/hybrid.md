# Phase 04 · Hybride Suche

113 Dokumente, 100 Entwicklungsfragen. Mit [diesen Regeln](../README.md#phase-04) kombiniere ich die Treffer. Alle Veränderungen beziehen sich auf die [Wortsuche](keyword.md) aus Phase 02.

Die Modellspalte zählt Fragen, bei denen ich einen Vektor für die Anfrage brauche. Im Versuch liegen alle Vektoren schon vor. Daraus kann ich weder die Zahl der Downloads noch die Wartezeit im Browser ablesen.

Die erste Schwelle stammt aus [Phase 03](semantic.md). Die strengere liegt über dem höchsten Modellwert der Fragen ohne Antwort. Beide wurden mit denselben Entwicklungsfragen bestimmt, die ich hier auswerte. Der Abschlusstest steht noch aus.

## Welche Fragen machen den Unterschied?

Hier vergleiche ich die ersten Treffer in der Vollsuche mit EmbeddingGemma. Ich nehme jede Frage auf, bei der eine der drei Varianten einen richtigen ersten Treffer gewinnt, verliert oder einen Fehlalarm auslöst. Ein Strich bedeutet, dass die Liste leer bleibt.

| Frage | Wortsuche | Fallback ab 0,410 | Fallback ab 0,422 | 75 % Wortgewicht ab 0,422 |
| --- | --- | --- | --- | --- |
| Warum ist mein Modell nur auf den Trainingsdaten gut? | [Kleine Modelle und Knowledge Distillation](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#57-d-kleine-modelle-und-knowledge-distillation) | **[Underfitting, Overfitting und Bias-Variance](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance)** | **[Underfitting, Overfitting und Bias-Variance](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/03.md#34-i-underfitting-overfitting-und-bias-variance)** | [Kleine Modelle und Knowledge Distillation](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#57-d-kleine-modelle-und-knowledge-distillation) |
| Wie finde ich Namen vor dem Aufruf eines Sprachmodells? | [Wie viel Handbuch braucht ein Agent?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md) | [Wie viel Handbuch braucht ein Agent?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md) | [Wie viel Handbuch braucht ein Agent?](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/tools.md) | **[Datenschutz vor dem LLM](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm)** |
| Was sagt der Median bei einem Ausreißer aus? | – | **[Verteilungen und Streuung](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/02.md#19-i-verteilungen-und-streuung)** | **[Verteilungen und Streuung](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/02.md#19-i-verteilungen-und-streuung)** | **[Verteilungen und Streuung](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/02.md#19-i-verteilungen-und-streuung)** |
| Warum ändert sich die Antwort bei höherer Temperatur? | – | **[Sampling, Temperature, Top-k und Top-p](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/05.md#52-i-sampling-temperature-top-k-und-top-p)** | – | – |
| Zwei Programme benutzen denselben Fehlercode | [Coding-Agenten und Code Review](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#14-e-coding-agenten-und-code-review) | **[Ein Fehlercode, zwei Kunden](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/mandanten.md)** | **[Ein Fehlercode, zwei Kunden](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/mandanten.md)** | [Coding-Agenten und Code Review](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#14-e-coding-agenten-und-code-review) |
| Ich möchte eine frühere Trainingsrunde exakt nachvollziehen | – | **[MLOps und Experiment-Tracking](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#91-d-mlops-und-experiment-tracking)** | – | – |
| Der Assistent behauptet fertig zu sein, aber die Änderung fehlt | – | **[Den Zustand nach dem Agentenlauf prüfen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/evals.md)** | **[Den Zustand nach dem Agentenlauf prüfen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/evals.md)** | **[Den Zustand nach dem Agentenlauf prüfen](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/evals.md)** |
| Learning Rate zu hoch | – | **[Learning Rate, Warm-up und Schedules](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#41-i-learning-rate-warm-up-und-schedules)** | **[Learning Rate, Warm-up und Schedules](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#41-i-learning-rate-warm-up-und-schedules)** | **[Learning Rate, Warm-up und Schedules](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/04.md#41-i-learning-rate-warm-up-und-schedules)** |
| Agenten | [Coding-Agenten und Code Review](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#14-e-coding-agenten-und-code-review) | [Coding-Agenten und Code Review](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#14-e-coding-agenten-und-code-review) | [Coding-Agenten und Code Review](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/01.md#14-e-coding-agenten-und-code-review) | **[Workflow oder Agent](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/07.md#72-i-workflow-oder-agent)** |
| Support Telefonnummer | [Datenschutz vor dem LLM](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) | [Datenschutz vor dem LLM](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) | [Datenschutz vor dem LLM](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) | [Datenschutz vor dem LLM](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/wissen/09.md#96-p-datenschutz-vor-dem-llm) |
| GitHub Rechnung als PDF herunterladen | – | [Vom Notebook zum Bericht](https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/osws.md) | – | – |

Fett markierte Treffer beantworten die Frage laut [meinen Bewertungen](../data/dev.tsv). Ein Artikel, der nur Hintergrundwissen liefert, zählt hier nicht.

## Vollsuche

### EmbeddingGemma

**Phase 03 ab 0,410**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@5 | MRR@5 | nDCG@5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,776 | 0,857 | 0,787 |
| Reciprocal Rank Fusion | 77/87 | +7 / −2 | 2/13 | 98 | 0,857 | 0,929 | 0,875 |
| 25 % Wortgewicht | 76/87 | +7 / −3 | 2/13 | 98 | 0,853 | 0,918 | 0,861 |
| 50 % Wortgewicht | 77/87 | +7 / −2 | 2/13 | 98 | 0,855 | 0,925 | 0,869 |
| 75 % Wortgewicht | 79/87 | +7 / −0 | 2/13 | 98 | 0,856 | 0,933 | 0,869 |
| Nur bei leerer Liste | 77/87 | +5 / −0 | 2/13 | 18 | 0,822 | 0,915 | 0,837 |
| Bei Lücke oder leerer Liste | 79/87 | +7 / −0 | 2/13 | 39 | 0,840 | 0,938 | 0,860 |

**Strenger Filter ab 0,422**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@5 | MRR@5 | nDCG@5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,776 | 0,857 | 0,787 |
| Reciprocal Rank Fusion | 76/87 | +5 / −1 | 1/13 | 98 | 0,834 | 0,912 | 0,854 |
| 25 % Wortgewicht | 75/87 | +5 / −2 | 1/13 | 98 | 0,834 | 0,902 | 0,844 |
| 50 % Wortgewicht | 76/87 | +5 / −1 | 1/13 | 98 | 0,832 | 0,908 | 0,848 |
| 75 % Wortgewicht | 77/87 | +5 / −0 | 1/13 | 98 | 0,833 | 0,910 | 0,847 |
| Nur bei leerer Liste | 75/87 | +3 / −0 | 1/13 | 18 | 0,799 | 0,892 | 0,814 |
| Bei Lücke oder leerer Liste | 77/87 | +5 / −0 | 1/13 | 39 | 0,817 | 0,915 | 0,837 |

### E5 Small

**Phase 03 ab 0,866**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@5 | MRR@5 | nDCG@5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,776 | 0,857 | 0,787 |
| Reciprocal Rank Fusion | 72/87 | +0 / −0 | 2/13 | 98 | 0,788 | 0,863 | 0,798 |
| 25 % Wortgewicht | 71/87 | +1 / −2 | 2/13 | 98 | 0,788 | 0,857 | 0,797 |
| 50 % Wortgewicht | 72/87 | +0 / −0 | 2/13 | 98 | 0,788 | 0,863 | 0,799 |
| 75 % Wortgewicht | 72/87 | +0 / −0 | 2/13 | 98 | 0,788 | 0,860 | 0,796 |
| Nur bei leerer Liste | 72/87 | +0 / −0 | 2/13 | 18 | 0,776 | 0,857 | 0,787 |
| Bei Lücke oder leerer Liste | 74/87 | +2 / −0 | 2/13 | 39 | 0,784 | 0,875 | 0,799 |

**Strenger Filter ab 0,867**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@5 | MRR@5 | nDCG@5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,776 | 0,857 | 0,787 |
| Reciprocal Rank Fusion | 72/87 | +0 / −0 | 1/13 | 98 | 0,786 | 0,863 | 0,798 |
| 25 % Wortgewicht | 72/87 | +1 / −1 | 1/13 | 98 | 0,786 | 0,863 | 0,799 |
| 50 % Wortgewicht | 72/87 | +0 / −0 | 1/13 | 98 | 0,786 | 0,863 | 0,798 |
| 75 % Wortgewicht | 72/87 | +0 / −0 | 1/13 | 98 | 0,786 | 0,860 | 0,795 |
| Nur bei leerer Liste | 72/87 | +0 / −0 | 1/13 | 18 | 0,776 | 0,857 | 0,787 |
| Bei Lücke oder leerer Liste | 74/87 | +2 / −0 | 1/13 | 39 | 0,784 | 0,875 | 0,799 |

### MiniLM

**Phase 03 ab 0,501**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@5 | MRR@5 | nDCG@5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,776 | 0,857 | 0,787 |
| Reciprocal Rank Fusion | 73/87 | +4 / −3 | 2/13 | 98 | 0,824 | 0,881 | 0,822 |
| 25 % Wortgewicht | 65/87 | +5 / −12 | 2/13 | 98 | 0,804 | 0,821 | 0,767 |
| 50 % Wortgewicht | 74/87 | +4 / −2 | 2/13 | 98 | 0,823 | 0,886 | 0,823 |
| 75 % Wortgewicht | 75/87 | +3 / −0 | 2/13 | 98 | 0,824 | 0,891 | 0,830 |
| Nur bei leerer Liste | 74/87 | +2 / −0 | 2/13 | 18 | 0,799 | 0,880 | 0,810 |
| Bei Lücke oder leerer Liste | 68/87 | +3 / −7 | 2/13 | 39 | 0,801 | 0,842 | 0,780 |

**Strenger Filter ab 0,566**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@5 | MRR@5 | nDCG@5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,776 | 0,857 | 0,787 |
| Reciprocal Rank Fusion | 74/87 | +2 / −0 | 1/13 | 98 | 0,796 | 0,879 | 0,812 |
| 25 % Wortgewicht | 70/87 | +4 / −6 | 1/13 | 98 | 0,799 | 0,856 | 0,796 |
| 50 % Wortgewicht | 75/87 | +3 / −0 | 1/13 | 98 | 0,799 | 0,885 | 0,817 |
| 75 % Wortgewicht | 73/87 | +1 / −0 | 1/13 | 98 | 0,796 | 0,870 | 0,806 |
| Nur bei leerer Liste | 73/87 | +1 / −0 | 1/13 | 18 | 0,788 | 0,869 | 0,798 |
| Bei Lücke oder leerer Liste | 70/87 | +2 / −4 | 1/13 | 39 | 0,799 | 0,855 | 0,793 |

## Startseite

### EmbeddingGemma

**Phase 03 ab 0,410**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@3 | MRR@3 | nDCG@3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,734 | 0,854 | 0,768 |
| Reciprocal Rank Fusion | 79/87 | +7 / −0 | 2/13 | 98 | 0,819 | 0,939 | 0,867 |
| 25 % Wortgewicht | 77/87 | +7 / −2 | 2/13 | 98 | 0,802 | 0,923 | 0,846 |
| 50 % Wortgewicht | 79/87 | +7 / −0 | 2/13 | 98 | 0,821 | 0,939 | 0,865 |
| 75 % Wortgewicht | 79/87 | +7 / −0 | 2/13 | 98 | 0,809 | 0,933 | 0,847 |
| Nur bei leerer Liste | 77/87 | +5 / −0 | 2/13 | 18 | 0,780 | 0,912 | 0,818 |
| Bei Lücke oder leerer Liste | 79/87 | +7 / −0 | 2/13 | 39 | 0,798 | 0,935 | 0,841 |

**Strenger Filter ab 0,422**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@3 | MRR@3 | nDCG@3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,734 | 0,854 | 0,768 |
| Reciprocal Rank Fusion | 77/87 | +5 / −0 | 1/13 | 98 | 0,796 | 0,916 | 0,844 |
| 25 % Wortgewicht | 75/87 | +5 / −2 | 1/13 | 98 | 0,790 | 0,904 | 0,830 |
| 50 % Wortgewicht | 77/87 | +5 / −0 | 1/13 | 98 | 0,798 | 0,916 | 0,842 |
| 75 % Wortgewicht | 77/87 | +5 / −0 | 1/13 | 98 | 0,786 | 0,910 | 0,824 |
| Nur bei leerer Liste | 75/87 | +3 / −0 | 1/13 | 18 | 0,757 | 0,889 | 0,795 |
| Bei Lücke oder leerer Liste | 77/87 | +5 / −0 | 1/13 | 39 | 0,775 | 0,912 | 0,818 |

### E5 Small

**Phase 03 ab 0,866**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@3 | MRR@3 | nDCG@3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,734 | 0,854 | 0,768 |
| Reciprocal Rank Fusion | 72/87 | +0 / −0 | 2/13 | 98 | 0,754 | 0,860 | 0,782 |
| 25 % Wortgewicht | 71/87 | +1 / −2 | 2/13 | 98 | 0,754 | 0,854 | 0,781 |
| 50 % Wortgewicht | 72/87 | +0 / −0 | 2/13 | 98 | 0,754 | 0,860 | 0,782 |
| 75 % Wortgewicht | 72/87 | +0 / −0 | 2/13 | 98 | 0,746 | 0,854 | 0,774 |
| Nur bei leerer Liste | 72/87 | +0 / −0 | 2/13 | 18 | 0,734 | 0,854 | 0,768 |
| Bei Lücke oder leerer Liste | 74/87 | +2 / −0 | 2/13 | 39 | 0,742 | 0,872 | 0,780 |

**Strenger Filter ab 0,867**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@3 | MRR@3 | nDCG@3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,734 | 0,854 | 0,768 |
| Reciprocal Rank Fusion | 72/87 | +0 / −0 | 1/13 | 98 | 0,748 | 0,860 | 0,781 |
| 25 % Wortgewicht | 72/87 | +1 / −1 | 1/13 | 98 | 0,748 | 0,860 | 0,781 |
| 50 % Wortgewicht | 72/87 | +0 / −0 | 1/13 | 98 | 0,748 | 0,860 | 0,781 |
| 75 % Wortgewicht | 72/87 | +0 / −0 | 1/13 | 98 | 0,740 | 0,854 | 0,771 |
| Nur bei leerer Liste | 72/87 | +0 / −0 | 1/13 | 18 | 0,734 | 0,854 | 0,768 |
| Bei Lücke oder leerer Liste | 74/87 | +2 / −0 | 1/13 | 39 | 0,742 | 0,872 | 0,780 |

### MiniLM

**Phase 03 ab 0,501**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@3 | MRR@3 | nDCG@3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,734 | 0,854 | 0,768 |
| Reciprocal Rank Fusion | 75/87 | +4 / −1 | 2/13 | 98 | 0,784 | 0,893 | 0,807 |
| 25 % Wortgewicht | 65/87 | +6 / −13 | 2/13 | 98 | 0,726 | 0,805 | 0,733 |
| 50 % Wortgewicht | 75/87 | +4 / −1 | 2/13 | 98 | 0,777 | 0,891 | 0,806 |
| 75 % Wortgewicht | 75/87 | +3 / −0 | 2/13 | 98 | 0,780 | 0,889 | 0,805 |
| Nur bei leerer Liste | 74/87 | +2 / −0 | 2/13 | 18 | 0,757 | 0,877 | 0,791 |
| Bei Lücke oder leerer Liste | 68/87 | +3 / −7 | 2/13 | 39 | 0,722 | 0,831 | 0,746 |

**Strenger Filter ab 0,566**

| Verfahren | Platz 1 | Neu / verloren | Fehlalarme | Anfragen ans Modell | Recall@3 | MRR@3 | nDCG@3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wortsuche | 72/87 | +0 / −0 | 1/13 | 0 | 0,734 | 0,854 | 0,768 |
| Reciprocal Rank Fusion | 74/87 | +2 / −0 | 1/13 | 98 | 0,761 | 0,879 | 0,793 |
| 25 % Wortgewicht | 70/87 | +4 / −6 | 1/13 | 98 | 0,767 | 0,856 | 0,778 |
| 50 % Wortgewicht | 74/87 | +2 / −0 | 1/13 | 98 | 0,761 | 0,879 | 0,793 |
| 75 % Wortgewicht | 73/87 | +1 / −0 | 1/13 | 98 | 0,757 | 0,868 | 0,785 |
| Nur bei leerer Liste | 73/87 | +1 / −0 | 1/13 | 18 | 0,746 | 0,866 | 0,779 |
| Bei Lücke oder leerer Liste | 70/87 | +2 / −4 | 1/13 | 39 | 0,754 | 0,852 | 0,771 |

In den [Rohdaten](hybrid.json) stehen pro Variante alle Anfragen ans Modell, Änderungen auf Platz eins, Fehlalarme und die geänderten Listen. Fehlt eine ID unter `changed`, gilt die Liste unter `ranked.results` der jeweiligen Ansicht in [keyword.json](keyword.json).
