# Schnellstart

[English — Hauptsprache](QUICK_START.md) · [Italiano](QUICK_START_IT.md) · **Deutsch**

[Toolavio öffnen](https://toolavio.com/de/) · [Überblick](../README.de.md) · [Beispieldateien](../examples/README.de.md) · [FAQ](FAQ_DE.md)

Probiere diese drei Aufgaben mit nicht vertraulichen Beispieldaten. Die Anleitungen beschreiben einen Ablauf und erwartete Inhalte, keine vollständigen Tests auf jedem Gerät. Beschriftungen können je nach Sprache und Release abweichen.

**Bewahre deine Originale auf.** Die [CSV- und JSON-Beispiele](../examples/README.de.md) sind erfunden; für die Datenwerkzeuge brauchst du keine privaten Dokumente.

## Das passende Werkzeug finden

Auf der [Startseite](https://toolavio.com/de/) hast du drei einfache Einstiegsmöglichkeiten:

- **Suchen:** Beschreibe dein Ziel im Suchfeld und öffne den passenden Vorschlag.
- **Direkt auswählen:** Wähle eine Schnellaktion oder eine der 12 Kategorien. Jede Kategorie öffnet ihre eigene Werkzeugliste.
- **Mit einer Datei beginnen:** Wähle eine Datei aus oder ziehe sie in den vorgesehenen Bereich. Öffne anschließend ein Werkzeug, das dieses Format unterstützt. Prüfe im Arbeitsbereich, ob die Datei übernommen wurde.

Stelle die benötigten Optionen ein, führe die Aktion aus und prüfe das Ergebnis. Lade herunter, was du behalten möchtest.

## Die zwölf Kategorien

Jede Kategorie hat einen eigenen direkten Link:

- [PDF](https://toolavio.com/de/pdf/)
- [Bilder](https://toolavio.com/de/images/)
- [Tabellen und Daten](https://toolavio.com/de/spreadsheet/)
- [Text](https://toolavio.com/de/text/)
- [Rechner](https://toolavio.com/de/calculators/)
- [Finanzen](https://toolavio.com/de/finance/)
- [Datum und Uhrzeit](https://toolavio.com/de/date-time/)
- [Entwicklerwerkzeuge](https://toolavio.com/de/developer/)
- [Web und SEO](https://toolavio.com/de/web-seo/)
- [Medien](https://toolavio.com/de/media/)
- [Datenschutz und Sicherheit](https://toolavio.com/de/privacy-security/)
- [Alltag](https://toolavio.com/de/everyday/)

## Häufig verwendete Werkzeuge wiederfinden

Wenn dein persönlicher Bereich auf der Startseite angezeigt wird, kannst du zwischen **Zuletzt verwendet** und **Favoriten** wechseln, auch wenn eine der Listen leer ist. Die zuletzt verwendeten Werkzeuge hängen davon ab, ob der Verlauf eingeschaltet ist.

Öffne ein Werkzeug und wähle im Arbeitsbereich **☆ Zu Favoriten hinzufügen**. Danach findest du es auf der Startseite unter **Favoriten** wieder. Ein Favorit speichert eine Verknüpfung zum Werkzeug, nicht deine Datei oder dein Ergebnis.

## 1. Bilder in einem PDF zusammenfassen

**Öffnen:** [PDF-Werkzeuge](https://toolavio.com/de/pdf/) und dort die Konvertierung von Bildern in PDF auswählen.

**Benötigt:** Zwei JPG-, PNG- oder WebP-Bilder, die du verwenden darfst.

1. Wähle die Bilder über **Dateien auswählen** in der gewünschten Reihenfolge.
2. Wähle **A4** oder **Originalgröße** und anschließend die Randeinstellung.
3. Drücke **Ausführen** und lade das PDF herunter, sobald es bereitsteht.
4. Öffne das heruntergeladene Dokument. Prüfe, ob für jedes Bild eine Seite in der richtigen Reihenfolge und mit lesbarem Inhalt vorhanden ist.

**Erwartetes Ergebnis:** Ein PDF mit beiden Bildern. Prüfe die Ausgabe, statt anzunehmen, dass jede Eigenschaft der Originalbilder erhalten bleibt. Große Bildsammlungen können den verfügbaren Arbeitsspeicher überschreiten.

## 2. Unterschiede zwischen zwei CSV-Dateien finden

**Öffnen:** [Tabellenwerkzeuge](https://toolavio.com/de/spreadsheet/) und dort den CSV-Dateivergleich auswählen.

Verwende [left.csv](../examples/csv/left.csv) und [right.csv](../examples/csv/right.csv) oder füge die folgenden Texte in die beiden Tabelleneingaben ein.

**Erste Tabelle — left.csv**

```csv
name,score
Ada,4.8
Bob,7.2
```

**Zweite Tabelle — right.csv**

```csv
name,score
Ada,4.8
Cyd,9.6
```

1. Füge das erste Beispiel in **Erste Tabelle**, das zweite in **Zweite Tabelle** ein oder wähle die zugehörigen Dateien.
2. Prüfe, ob beide Eingaben vorhanden sind. Die Beispiele verwenden Kommas und eine Kopfzeile.
3. Starte den Vergleich und kontrolliere gemeinsame sowie nur in einer Eingabe vorhandene Zeilen.
4. Kopiere das Ergebnis oder lade es herunter. Die Kopie enthält die Ergebniszeilen; der Download ist ein JSON-Dokument mit den drei Tabellengruppen, keine CSV-Datei.

**Erwarteter Inhalt:** Ada/4.8 ist gemeinsam; Bob/7.2 steht nur in der ersten Tabelle; Cyd/9.6 nur in der zweiten.

Die beschriebene Operation vergleicht Zeilen über alle Spalten. Ein gleicher Name allein macht zwei Zeilen nicht identisch. Dies ist kein allgemeines Zusammenführen von Datenbanken.

## 3. CSV bereinigen und in Flow in JSON umwandeln

**Öffnen:** [Toolavio Flow](https://toolavio.com/de/flow/).

Verwende [clean-me.csv](../examples/csv/clean-me.csv) oder füge Folgendes ein:

```csv
name,score
Ada,4.8

Zoe,7.25
```

1. Wähle **CSV bereinigen → CSV in JSON**. Weichen die verfügbaren Vorlagen ab, füge die entsprechenden kompatiblen Operationen hinzu.
2. Füge das Beispiel in den Eingabebereich ein oder wähle die Datei einmal aus. Kontrolliere Schritte und Bereinigungsoptionen vor dem Start.
3. Drücke **Flow ausführen** und prüfe die endgültige Ausgabe sowie angezeigte Zwischenergebnisse.
4. Lade das JSON herunter und kontrolliere die vorgesehenen Datensätze und Werte.

**Erwarteter Inhalt:** Die gewählte Bereinigung wird vor der Konvertierung ausgeführt; Ada/4.8 und Zoe/7.25 bleiben erhalten. Prüfe, ob Zellen als Zeichenfolgen oder Zahlen exportiert werden. Nicht jede Konvertierung erhält alle Datentypen oder Formatierungsdetails.

Flow verbindet kompatible Operationen, keine beliebigen Kombinationen. Verfügbare Vorlagen und erweiterte Funktionen können variieren.

## Eine weitere kurze Prüfung: JSON formatieren

Öffne [JSON formatieren](https://toolavio.com/de/developer/json-format/), füge [sample.json](../examples/json/sample.json) ein, lasse die Einrückung bei **2** und starte die Aktion. Prüfe, ob die Ausgabe lesbarer ist und weiterhin `project`, `sample` sowie alle drei Zahlen enthält. Das erwartete Objekt steht in der [Beispielanleitung](../examples/README.de.md).

## Den Ablauf teilen, nicht die Dateien

**Workflow teilen** übermittelt unterstützte Schritte und Einstellungen; Empfänger verwenden eigene Eingaben. Kontrolliere die Konfiguration vor dem Versand auf vertrauliche Texte.

**Werkzeug teilen** sendet einen öffentlichen Link. **Ergebnis teilen** kann die erzeugte Datei an eine ausgewählte Anwendung senden. Das sind unterschiedliche Aktionen.

## Offline-Nutzung und Installation

Öffne [Offline-Pakete](https://toolavio.com/de/offline/) mit bestehender Verbindung und bereite das benötigte Paket vor. In Toolavio 11.0.0 bleiben ältere Pakete gespeichert, werden aber als veraltet markiert und sind für die neue App erst nach einem ausdrücklichen Update bereit. Nur ein vollständiger, verifizierter Download ersetzt die vorige Kopie; Abbruch oder Fehler erhalten diese Kopie.

Teste das konkrete Werkzeug, bevor du dich offline darauf verlässt. Die Installation der Web-App macht nicht jede Funktion ohne Netzwerk verfügbar. Browserspeicher, heruntergeladene Ressourcen, Updates und Kontodienste bleiben relevant. Favoriten, Vorlagen und lokale Projekte bleiben erhalten, aber Browserspeicher ist kein Backup.

## Free5 in drei Schritten

1. Öffne den [TAE-Codegenerator](https://toolavio.com/tae/?lang=de), wähle Widgetsprache und erstes Werkzeug und kopiere den vollständigen Code.
2. Füge Container und Skript in den vorgesehenen eigenen HTML-Bereich deiner Website ein. Erlaube Toolavio-Skripte und Frames.
3. Veröffentliche die HTTPS-Seite, öffne sie außerhalb des Editors und teste eine kleine fiktive PDF. Bewahre das Original auf und prüfe den Download.

Du musst weder die Anwendung installieren noch eine Kundendatenbank einrichten. Free5 benötigt eine HTTPS-Seite, die Toolavio-Skript und Frame erlaubt. Weitere kompatible Werkzeuge brauchen eine registrierte Installation und eine ausdrückliche Auswahl pro Website.

[Vollständige Anleitung für Free5 und registrierte Websites lesen](../tae/README.de.md)

## Etwas funktioniert nicht?

Bewahre das Original auf, prüfe Format- und Größenlimits und teste ein kleines synthetisches Beispiel. Lösche Website-Daten nicht, bevor du benötigte lokale Arbeit gesichert hast. Nutze [Support](../SUPPORT.de.md), um das Problem ohne private Informationen zu beschreiben.

Aktuelle Produktänderungen stehen auf der offiziellen [Updates-Seite](https://toolavio.com/de/updates.html).
