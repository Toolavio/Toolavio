# Zuvor dokumentierte Toolavio-Versionen

[English — main](RELEASE_HISTORY.md) · [Italiano](RELEASE_HISTORY_IT.md) · **Deutsch**

Diese Seite bewahrt die zuvor in der Haupt-README gezeigten Release-Texte mit ihren ursprünglichen Daten. Sie ist ein Archiv dieser Dokumentation und kein zweiter unabhängig gepflegter Produkt-Changelog. Die [offizielle Updates-Seite](https://toolavio.com/de/updates.html) bleibt die Referenz für veröffentlichte Produktänderungen.

[Zurück zum Projekt](../README.de.md)

**Version zum Zeitpunkt dieser Archivfassung:** Toolavio 11.0.0 · Build 2, veröffentlicht am 2026-12-03T16:32:37.959Z und verifiziert am 2026-12-03T16:32:57.483Z (UTC). Die folgenden Abschnitte bewahren frühere Versionen; die offizielle Updates-Seite bleibt maßgeblich.

## Toolavio 10.5.3 · Build 1

**Veröffentlicht: 2026-12-03T04:49:11.035Z (UTC); verifiziert: 2026-12-03T04:49:29.404Z (UTC).** Zuverlässigere Tabellenexporte, Textwerkzeuge und Berechnungen.

- Datumsanzeige in Tabellen und doppelte Blattdateinamen in ZIP-Exporten korrigiert. Aufteilen und Extrahieren stoppen, wenn Formelbezüge nicht sicher erhalten werden können.
- Die SQL- und CSS-Formatierung erhält Text in Anführungszeichen. Eingabeprüfungen weisen ungültige Werte und nicht unterstützte XML-/YAML-Strukturen deutlicher zurück.
- Rundungsfehler bei Fliesen und Tapetenrollen korrigiert und Mittelwerte sowie Abstände mit sehr großen oder kleinen Zahlen verbessert.
- Neue Fehler bei Eingabeprüfung und Dateiverarbeitung werden in der ausgewählten Sprache angezeigt.

## Toolavio 10.5.2 · Build 1

**Veröffentlicht: 2026-12-02T23:44:50.689Z (UTC); verifiziert: 2026-12-02T23:45:08.775Z (UTC).** Passendere Fotosuche, klarere Umrechnungserklärungen und ein leichterer Einstieg in Pro.

- Suchanfragen zum Verkleinern von Fotos zeigen zuverlässiger Werkzeuge für Bildgröße und Komprimierung.
- Einheitenumrechnungen erklären den Rechenweg klarer; Beschreibungen von Tabellenergebnissen sind natürlicher formuliert.
- Pro-Demo und Dokumenteneinstieg stehen vor den Preisen, mit klareren Hinweisen zu Zugang, Download und unveränderten Originalen.
- Statistiken zu öffentlichen Suchergebnissen und geöffneten Arbeitsbereichen beachten die bestehende Analyse-Einwilligung, ohne Suchtexte oder Dokumentinhalte zu übertragen.

## Toolavio 10.5.1 · Build 2 / TAE 0.4.1 · Build 2

**Toolavio 10.5.1 · Build 2 / TAE 0.4.1 · Build 2.** Veröffentlicht: **2026-12-02T19:17:25.512Z (UTC)**. [Offizielle Updates](https://toolavio.com/de/updates.html)

Ein übersichtlicherer Premium-Arbeitsbereich mit klarerer Werkzeugauswahl.

- Premium zeigt die Werkzeugnavigation auf breiten Bildschirmen neben dem Arbeitsbereich. Auf kleinen Bildschirmen lässt sich die Werkzeugliste einklappen; das aktuelle Werkzeug bleibt sichtbar.
- Kurze Beschreibungen erleichtern die Werkzeugauswahl. Suche und Kategoriefilter lassen sich zurücksetzen; jede Seite zeigt weiterhin höchstens 12 Werkzeuge.
- Ein erneuter Klick auf das aktuelle Werkzeug erhält Eingaben, Optionen und Ergebnis.
- Die fünf Free-Werkzeuge und die bestehenden Zugriffsregeln für Websites bleiben unverändert.
- Werkzeugauswahl, Dateifunktionen und Sprachauswahl bleiben deaktiviert, bis das Widget bereit ist.

Lade nach der Aktualisierung benötigte Offlinepakete erneut herunter. Favoriten, Vorlagen und lokale Projekte bleiben erhalten.

## Toolavio 10.5.0 · Build 1 / TAE 0.4.0 · Build 1

**Toolavio 10.5.0 · Build 1 / TAE 0.4.0 · Build 1.** Veröffentlicht: **2026-12-02T08:59:05.329Z (UTC)**. [Offizielle Updates](https://toolavio.com/de/updates.html).

Getrennte Einbettungscodes für Free und Premium und ein kompakter Premium-Katalog: Suche, verfügbare Kategorien und höchstens 12 Werkzeuge pro Seite. Vorhandene Codes funktionieren weiterhin; Abrechnung und Autorisierungsprüfungen bleiben unverändert. Lade nach der Aktualisierung benötigte Offlinepakete erneut herunter. Favoriten, Vorlagen und lokale Projekte bleiben erhalten.

<a id="aktuelle-version"></a>
## Zuvor dokumentierte Version · Toolavio 10.4.5 Build 1

**Toolavio 10.4.5 · Build 1 und TAE 0.3.2 · Build 1. Veröffentlicht: 2026-12-02T02:48:14.118Z (UTC).** [Offizielle Release-Hinweise lesen](https://toolavio.com/de/updates.html).

Klarere Eingabefehler, passendere Suchergebnisse und sicherere Datenumwandlungen.

- Normalisierte CSV-Spaltennamen bleiben eindeutig, auch wenn Namen bereits ein numerisches Suffix enthalten.
- Beim Abflachen von JSON bleiben leere Objekte erhalten. Beim Abflachen und Wiederherstellen verschachtelter Objekte werden widersprüchliche Pfade zurückgewiesen. JSON nach CSV oder XLSX wird bei drohendem Genauigkeitsverlust abgebrochen.
- Ungültige Felder nennen die zutreffende Grenze und erhalten den Tastaturfokus. Bearbeiten oder Zurücksetzen entfernt die Fehlerzuordnung.
- Alltägliche Anfragen und Tippfehler werden bei der Werkzeugsuche besser erkannt.
- Pro-Demodokumente werden in der gewählten Sprache erstellt. Eine neue leere Seite wird der Demo hinzugefügt, ohne den Import persönlicher Dateien freizugeben.
- Die Offline-Metadaten der ursprünglichen PDF- und Bildwerkzeuge erläutern den erforderlichen ersten Ressourcenabruf genauer.
- Beim Aktualisieren der Fußzeilen in generierten Seiten wird die bisherige Seite erst ersetzt, wenn die neue vollständig geschrieben wurde.
- Das Datenschutzfenster benötigt auf kleinen Bildschirmen weniger Platz. Auswahlmöglichkeiten, Einwilligungen und Schriftgröße bleiben unverändert; Schaltflächenbeschriftungen werden bei Bedarf ohne Überlappungen umgebrochen.

Lade nach der Aktualisierung benötigte Offlinepakete erneut herunter. Favoriten, Vorlagen und lokale Projekte bleiben erhalten.

## Zuvor dokumentierte Version · Toolavio 10.4.4 Build 1

**Toolavio 10.4.4 · Build 1 und TAE 0.3.2 · Build 1. Veröffentlicht: 2026-12-01T22:20:05.115Z (UTC).** [Offizielle Release-Hinweise lesen](https://toolavio.com/de/updates.html).

PDF Studio behält hinzugefügte Elemente und Schwärzungsbereiche beim Export gedrehter oder beschnittener Seiten an der gewählten Position; sichtbare Unterschriften auf PDF-Seiten behalten ihre Proportionen. Beim Umbenennen eines JSON-Schlüssels bleiben seine Daten erhalten, wenn der Name gleich bleibt. Ein bereits vergebener Zielname führt zu einer klaren Fehlermeldung. Transformationen und Vergleiche brechen ab, wenn Zahlen an Präzision verlieren würden, statt sie unbemerkt zu runden; die JSON-Formatierung erhält die ursprüngliche Zahlenschreibweise. Der Vergleich unterscheidet Arrays von Objekten, und neue Fehlermeldungen erklären in der gewählten Sprache, wie es weitergeht. Außerdem wurde die HTML-Struktur der PDF- und Bildarbeitsbereiche bereinigt.

Lade nach der Aktualisierung benötigte Offlinepakete erneut herunter. Favoriten, Vorlagen und lokale Projekte bleiben erhalten.

## Zuvor dokumentierte Version · Toolavio 10.4.3 Build 1

**Toolavio 10.4.3 · Build 1 und TAE 0.3.2 · Build 1. Veröffentlicht: 2026-12-01T19:18:39.542Z (UTC).** [Offizielle Release-Hinweise lesen](https://toolavio.com/de/updates.html).

Werkzeugbeschreibungen und Datenschutzhinweise sind kontrastreicher. Das Toolavio-Zeichen und der Name stehen mittig über der Zweckbeschreibung. Die Fußzeile fasst die vorhandenen Links in drei Bereiche zusammen; die bestehenden hellen und dunklen Pro-Ansichten zeigen besser lesbare Hilfetexte.

Lade nach der Aktualisierung benötigte Offlinepakete erneut herunter. Favoriten, Vorlagen und lokale Projekte bleiben erhalten.

## Zuvor dokumentierte Version · Toolavio 10.4.2 Build 1

**Toolavio 10.4.2 · Build 1 und TAE 0.3.2 · Build 1. Veröffentlicht: 2026-12-01T16:58:36.496Z (UTC).** [Offizielle Release-Hinweise lesen](https://toolavio.com/de/updates.html).

Die Startseite bietet für jede der 12 Kategorien einen eigenen direkten Link und übersichtlichere Werkzeugkarten. Wenn der persönliche Bereich angezeigt wird, bleiben Zuletzt verwendet und Favoriten verfügbar; die leere Favoritenansicht erklärt das erste Speichern. Seiten und Arbeitsbereiche haben ein einheitlicheres Erscheinungsbild, und Pro verwendet die klare Schaltfläche Anmelden. Free5 behält dieselben fünf PDF-Werkzeuge, denselben Einbettungscode und die 17 Sprachen.

Ausgewählte Werkzeugseiten enthalten weiterhin **203 mit den Verarbeitungsmodulen geprüfte Beispiele** und **354 aus konfigurierten Einheitenumrechnungen abgeleitete Gleichungen**. Diese Prüfungen betreffen angegebene Eingaben und konfigurierte Beziehungen; sie zertifizieren nicht jede Operation und kalibrieren Umrechnungen nicht unabhängig. Lade wichtige Ergebnisse herunter, bevor du eine geöffnete Seite aktualisierst.

Lade nach der Aktualisierung benötigte Offlinepakete erneut herunter. Favoriten, Vorlagen und lokale Projekte bleiben erhalten.

## Zuvor dokumentierte Version

**Toolavio 10.4.1 · Build 2 und TAE 0.3.1 · Build 2. Veröffentlicht: 2026-12-01T10:22:59.013Z (UTC).** [Offizielle Release-Hinweise lesen](https://toolavio.com/de/updates.html).

Das Update erleichtert häufige Aufgaben: Schnellaktionen sind von optionalen erweiterten Funktionen getrennt, Formulare und Ergebnisaktionen verständlicher, und PDF Studio erklärt den Schritt vom Erstellen zum Herunterladen. Dazu kommen Korrekturen bei Eingabeprüfungen, Text- und Datumsumwandlungen, Suche und zwischengespeicherten Ressourcen. Free5 bleibt bei fünf öffentlichen PDF-Werkzeugen; weitere kompatible Werkzeuge erfordern eine ausdrückliche Auswahl je registrierter Website.

