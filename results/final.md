# Phase 10 · Freigabe der Suche

[Versuchsplan](../final-plan.md) · [Externe Eingaben](../data/final.tsv) · [Alle Listen und Entscheidungen](final.json)

Die Startseite zeigt drei Plätze, die Vollsuche im Test fünf. Ein passender Treffer hat mindestens zwei Relevanzpunkte. Die Spalte „Gefunden“ zählt Fragen mit mindestens einem passenden Treffer.

## Entscheidung

- **Nur leere Listen** · Freigegeben
- **Wörterbuch** · Kein externer Gewinn auf Platz eins
- **Kombiniert** · Zusätzliche Modellanfrage, Erster Treffer verloren, Neuer Fehlalarm, Letzter passender Treffer verloren
- **Schwelle 0,350** · Neuer Fehlalarm, Erster Treffer verloren, Letzter passender Treffer verloren

## Externe Begriffe

| Ansicht | Verfahren | Platz 1 | Gefunden | Fehlalarme | Modellanfragen |
| --- | --- | ---: | ---: | ---: | ---: |
| Vollsuche mit Modell | Bisher | 52/68 | 54/68 | 1/20 | 58/88 |
| Vollsuche mit Modell | Nur leere Listen | 52/68 | 54/68 | 1/20 | 58/88 |
| Vollsuche mit Modell | Wörterbuch | 52/68 | 54/68 | 1/20 | 58/88 |
| Vollsuche mit Modell | Kombiniert | 51/68 | 55/68 | 1/20 | 88/88 |
| Vollsuche mit Modell | Schwelle 0,350 | 57/68 | 61/68 | 1/20 | 58/88 |
| Startseite mit Modell | Bisher | 52/68 | 54/68 | 1/20 | 58/88 |
| Startseite mit Modell | Nur leere Listen | 52/68 | 54/68 | 1/20 | 58/88 |
| Startseite mit Modell | Wörterbuch | 52/68 | 54/68 | 1/20 | 58/88 |
| Vollsuche ohne Modell | Bisher | 35/68 | 35/68 | 1/20 | 0/88 |
| Vollsuche ohne Modell | Nur leere Listen | 35/68 | 35/68 | 1/20 | 0/88 |
| Vollsuche ohne Modell | Wörterbuch | 35/68 | 35/68 | 1/20 | 0/88 |
| Startseite ohne Modell | Bisher | 35/68 | 35/68 | 1/20 | 0/88 |
| Startseite ohne Modell | Nur leere Listen | 35/68 | 35/68 | 1/20 | 0/88 |
| Startseite ohne Modell | Wörterbuch | 35/68 | 35/68 | 1/20 | 0/88 |

## Entwicklung

| Ansicht | Verfahren | Platz 1 | Gefunden | Fehlalarme | Modellanfragen |
| --- | --- | ---: | ---: | ---: | ---: |
| Vollsuche mit Modell | Bisher | 77/87 | 83/87 | 1/13 | 39/100 |
| Vollsuche mit Modell | Nur leere Listen | 77/87 | 83/87 | 1/13 | 39/100 |
| Vollsuche mit Modell | Wörterbuch | 77/87 | 83/87 | 1/13 | 39/100 |
| Vollsuche mit Modell | Kombiniert | 77/87 | 84/87 | 2/13 | 98/100 |
| Vollsuche mit Modell | Schwelle 0,350 | 79/87 | 85/87 | 7/13 | 39/100 |
| Startseite mit Modell | Bisher | 77/87 | 82/87 | 1/13 | 39/100 |
| Startseite mit Modell | Nur leere Listen | 77/87 | 82/87 | 1/13 | 39/100 |
| Startseite mit Modell | Wörterbuch | 77/87 | 82/87 | 1/13 | 39/100 |
| Vollsuche ohne Modell | Bisher | 72/87 | 78/87 | 1/13 | 0/100 |
| Vollsuche ohne Modell | Nur leere Listen | 72/87 | 78/87 | 1/13 | 0/100 |
| Vollsuche ohne Modell | Wörterbuch | 72/87 | 78/87 | 1/13 | 0/100 |
| Startseite ohne Modell | Bisher | 72/87 | 77/87 | 1/13 | 0/100 |
| Startseite ohne Modell | Nur leere Listen | 72/87 | 77/87 | 1/13 | 0/100 |
| Startseite ohne Modell | Wörterbuch | 72/87 | 77/87 | 1/13 | 0/100 |

## Abschlusstest

| Ansicht | Verfahren | Platz 1 | Gefunden | Fehlalarme | Modellanfragen |
| --- | --- | ---: | ---: | ---: | ---: |
| Vollsuche mit Modell | Bisher | 32/43 | 36/43 | 3/7 | 31/50 |
| Vollsuche mit Modell | Nur leere Listen | 32/43 | 36/43 | 3/7 | 31/50 |
| Vollsuche mit Modell | Wörterbuch | 32/43 | 36/43 | 3/7 | 31/50 |
| Vollsuche mit Modell | Kombiniert | 32/43 | 35/43 | 3/7 | 50/50 |
| Vollsuche mit Modell | Schwelle 0,350 | 34/43 | 38/43 | 4/7 | 31/50 |
| Startseite mit Modell | Bisher | 32/43 | 35/43 | 3/7 | 31/50 |
| Startseite mit Modell | Nur leere Listen | 32/43 | 35/43 | 3/7 | 31/50 |
| Startseite mit Modell | Wörterbuch | 32/43 | 35/43 | 3/7 | 31/50 |
| Vollsuche ohne Modell | Bisher | 29/43 | 31/43 | 2/7 | 0/50 |
| Vollsuche ohne Modell | Nur leere Listen | 29/43 | 31/43 | 2/7 | 0/50 |
| Vollsuche ohne Modell | Wörterbuch | 29/43 | 31/43 | 2/7 | 0/50 |
| Startseite ohne Modell | Bisher | 29/43 | 30/43 | 2/7 | 0/50 |
| Startseite ohne Modell | Nur leere Listen | 29/43 | 30/43 | 2/7 | 0/50 |
| Startseite ohne Modell | Wörterbuch | 29/43 | 30/43 | 2/7 | 0/50 |

## Gegenprobe

| Ansicht | Verfahren | Platz 1 | Gefunden | Fehlalarme | Modellanfragen |
| --- | --- | ---: | ---: | ---: | ---: |
| Vollsuche mit Modell | Bisher | 19/24 | 20/24 | 2/6 | 27/30 |
| Vollsuche mit Modell | Nur leere Listen | 20/24 | 21/24 | 2/6 | 27/30 |
| Vollsuche mit Modell | Wörterbuch | 20/24 | 21/24 | 2/6 | 27/30 |
| Vollsuche mit Modell | Kombiniert | 20/24 | 22/24 | 2/6 | 29/30 |
| Vollsuche mit Modell | Schwelle 0,350 | 20/24 | 22/24 | 2/6 | 27/30 |
| Startseite mit Modell | Bisher | 19/24 | 20/24 | 2/6 | 27/30 |
| Startseite mit Modell | Nur leere Listen | 20/24 | 21/24 | 2/6 | 27/30 |
| Startseite mit Modell | Wörterbuch | 20/24 | 21/24 | 2/6 | 27/30 |
| Vollsuche ohne Modell | Bisher | 10/24 | 10/24 | 2/6 | 0/30 |
| Vollsuche ohne Modell | Nur leere Listen | 11/24 | 11/24 | 2/6 | 0/30 |
| Vollsuche ohne Modell | Wörterbuch | 11/24 | 11/24 | 2/6 | 0/30 |
| Startseite ohne Modell | Bisher | 10/24 | 10/24 | 2/6 | 0/30 |
| Startseite ohne Modell | Nur leere Listen | 11/24 | 11/24 | 2/6 | 0/30 |
| Startseite ohne Modell | Wörterbuch | 11/24 | 11/24 | 2/6 | 0/30 |

## Fachfragen

| Ansicht | Verfahren | Platz 1 | Gefunden | Fehlalarme | Modellanfragen |
| --- | --- | ---: | ---: | ---: | ---: |
| Vollsuche mit Modell | Bisher | 11/24 | 14/24 | 0/6 | 22/30 |
| Vollsuche mit Modell | Nur leere Listen | 15/24 | 18/24 | 0/6 | 22/30 |
| Vollsuche mit Modell | Wörterbuch | 16/24 | 19/24 | 0/6 | 22/30 |
| Vollsuche mit Modell | Kombiniert | 16/24 | 18/24 | 0/6 | 23/30 |
| Vollsuche mit Modell | Schwelle 0,350 | 12/24 | 16/24 | 0/6 | 22/30 |
| Startseite mit Modell | Bisher | 11/24 | 12/24 | 0/6 | 22/30 |
| Startseite mit Modell | Nur leere Listen | 15/24 | 16/24 | 0/6 | 22/30 |
| Startseite mit Modell | Wörterbuch | 16/24 | 17/24 | 0/6 | 22/30 |
| Vollsuche ohne Modell | Bisher | 6/24 | 8/24 | 0/6 | 0/30 |
| Vollsuche ohne Modell | Nur leere Listen | 12/24 | 14/24 | 0/6 | 0/30 |
| Vollsuche ohne Modell | Wörterbuch | 14/24 | 16/24 | 0/6 | 0/30 |
| Startseite ohne Modell | Bisher | 6/24 | 8/24 | 0/6 | 0/30 |
| Startseite ohne Modell | Nur leere Listen | 12/24 | 14/24 | 0/6 | 0/30 |
| Startseite ohne Modell | Wörterbuch | 14/24 | 16/24 | 0/6 | 0/30 |
