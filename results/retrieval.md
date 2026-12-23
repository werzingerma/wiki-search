# Phase 09 · Welche Artikel kommen überhaupt in die Auswahl?

Top 5 zählt Fragen mit mindestens einem passenden Treffer. Recall@5 misst je Frage den Anteil aller passenden Artikel und mittelt diese Anteile. Gewinne und Verluste beziehen sich auf Top 5. Alle Varianten verwenden denselben Korpus.

[Versuchsplan](../retrieval-plan.md) · [Interaktiver Vergleich](https://werzingerma.github.io/#kandidaten)

| Tokens | Überlappung | Abschnitte | Vektorbytes |
| ---: | ---: | ---: | ---: |
| 96 | 16 | 481 | 1477632 |
| 48 | 8 | 920 | 2826240 |
| 96 | 0 | 424 | 1302528 |

## Gegenprobe aus Phase 08

| Variante | Top 5 | Platz 1 | Fehlalarme | Recall@5 | MRR@5 | Anfragen ans Modell |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Bisher | 20/24 | 19/24 | 2/6 | 0,813 | 0,813 | 27/30 |
| Wörterbuch | 21/24 | 20/24 | 2/6 | 0,854 | 0,854 | 27/30 |
| Kurze Abschnitte | 21/24 | 20/24 | 2/6 | 0,854 | 0,854 | 27/30 |
| Ohne Überlappung | 21/24 | 19/24 | 2/6 | 0,854 | 0,833 | 27/30 |
| RRF | 20/24 | 18/24 | 2/6 | 0,813 | 0,792 | 29/30 |
| Kombiniert | 22/24 | 20/24 | 2/6 | 0,896 | 0,875 | 29/30 |
| Schwelle 0,350 | 22/24 | 20/24 | 2/6 | 0,896 | 0,862 | 27/30 |

| Variante | Neu in den Top 5 | Aus den Top 5 gefallen |
| --- | --- | --- |
| Wörterbuch | F1-Score | – |
| Kurze Abschnitte | Ein Bild erst durch einen engen Flaschenhals schicken und dann rekonstruieren | – |
| Ohne Überlappung | Der Bewerter bevorzugt immer die Antwort, die ich ihm zuerst zeige | – |
| RRF | – | – |
| Kombiniert | Ein Bild erst durch einen engen Flaschenhals schicken und dann rekonstruieren · F1-Score | – |
| Schwelle 0,350 | Ein Bild erst durch einen engen Flaschenhals schicken und dann rekonstruieren · Der Bewerter bevorzugt immer die Antwort, die ich ihm zuerst zeige | – |

## Neue Fachfragen

| Variante | Top 5 | Platz 1 | Fehlalarme | Recall@5 | MRR@5 | Anfragen ans Modell |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Bisher | 14/24 | 11/24 | 0/6 | 0,583 | 0,500 | 22/30 |
| Wörterbuch | 19/24 | 16/24 | 0/6 | 0,792 | 0,708 | 22/30 |
| Kurze Abschnitte | 13/24 | 10/24 | 0/6 | 0,542 | 0,456 | 22/30 |
| Ohne Überlappung | 13/24 | 11/24 | 0/6 | 0,542 | 0,486 | 22/30 |
| RRF | 13/24 | 12/24 | 0/6 | 0,542 | 0,510 | 23/30 |
| Kombiniert | 18/24 | 16/24 | 0/6 | 0,750 | 0,698 | 23/30 |
| Schwelle 0,350 | 16/24 | 12/24 | 0/6 | 0,667 | 0,563 | 22/30 |

| Variante | Neu in den Top 5 | Aus den Top 5 gefallen |
| --- | --- | --- |
| Wörterbuch | F1 Maß · kNN · Faltungsnetz · E2E Test · Was sagt das 95th percentile bei der Latenz aus? | – |
| Kurze Abschnitte | Mein Prompt ist so voll, dass kein Platz mehr für die Ausgabe bleibt | Wie kann ich mit einem Contract Test zwei Dienste absichern? · Warum ist die Richtung mit der größten Varianz für die Klassentrennung manchmal nutzlos? |
| Ohne Überlappung | – | Warum ist die Richtung mit der größten Varianz für die Klassentrennung manchmal nutzlos? |
| RRF | – | Wie kann ich mit einem Contract Test zwei Dienste absichern? |
| Kombiniert | F1 Maß · kNN · Faltungsnetz · E2E Test · Was sagt das 95th percentile bei der Latenz aus? · Mein Prompt ist so voll, dass kein Platz mehr für die Ausgabe bleibt | Wie kann ich mit einem Contract Test zwei Dienste absichern? · Warum ist die Richtung mit der größten Varianz für die Klassentrennung manchmal nutzlos? |
| Schwelle 0,350 | kNN · Mein Prompt ist so voll, dass kein Platz mehr für die Ausgabe bleibt · Die Erfolgsquote sinkt allein durch einen anderen Mix an Supportfällen | Wie bekomme ich einzelne Gewichte beim Training genau auf null? |

## Abschlusstest aus Phase 07

| Variante | Top 5 | Platz 1 | Fehlalarme | Recall@5 | MRR@5 | Anfragen ans Modell |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Bisher | 36/43 | 32/43 | 3/7 | 0,729 | 0,781 | 31/50 |
| Wörterbuch | 36/43 | 32/43 | 3/7 | 0,729 | 0,781 | 31/50 |
| Kurze Abschnitte | 35/43 | 32/43 | 3/7 | 0,717 | 0,767 | 31/50 |
| Ohne Überlappung | 36/43 | 32/43 | 3/7 | 0,729 | 0,779 | 31/50 |
| RRF | 36/43 | 32/43 | 3/7 | 0,745 | 0,785 | 50/50 |
| Kombiniert | 35/43 | 32/43 | 3/7 | 0,733 | 0,773 | 50/50 |
| Schwelle 0,350 | 38/43 | 34/43 | 4/7 | 0,783 | 0,822 | 31/50 |

| Variante | Neu in den Top 5 | Aus den Top 5 gefallen |
| --- | --- | --- |
| Wörterbuch | – | – |
| Kurze Abschnitte | – | Mein Netz erkennt immer dieselbe Kante an verschiedenen Stellen |
| Ohne Überlappung | – | – |
| RRF | – | – |
| Kombiniert | – | Mein Netz erkennt immer dieselbe Kante an verschiedenen Stellen |
| Schwelle 0,350 | Aktivierungsfunktin · Monitoring | – |

## Entwicklungsfragen

| Variante | Top 5 | Platz 1 | Fehlalarme | Recall@5 | MRR@5 | Anfragen ans Modell |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Bisher | 83/87 | 77/87 | 1/13 | 0,817 | 0,915 | 39/100 |
| Wörterbuch | 83/87 | 77/87 | 1/13 | 0,817 | 0,915 | 39/100 |
| Kurze Abschnitte | 84/87 | 75/87 | 2/13 | 0,836 | 0,906 | 39/100 |
| Ohne Überlappung | 82/87 | 76/87 | 1/13 | 0,815 | 0,900 | 39/100 |
| RRF | 83/87 | 76/87 | 1/13 | 0,834 | 0,912 | 98/100 |
| Kombiniert | 84/87 | 77/87 | 2/13 | 0,850 | 0,915 | 98/100 |
| Schwelle 0,350 | 85/87 | 79/87 | 7/13 | 0,832 | 0,938 | 39/100 |

| Variante | Neu in den Top 5 | Aus den Top 5 gefallen |
| --- | --- | --- |
| Wörterbuch | – | – |
| Kurze Abschnitte | Warum ändert sich die Antwort bei höherer Temperatur? | – |
| Ohne Überlappung | – | Der Assistent behauptet fertig zu sein, aber die Änderung fehlt |
| RRF | – | – |
| Kombiniert | Warum ändert sich die Antwort bei höherer Temperatur? | – |
| Schwelle 0,350 | Warum ändert sich die Antwort bei höherer Temperatur? · Ich möchte eine frühere Trainingsrunde exakt nachvollziehen | – |
