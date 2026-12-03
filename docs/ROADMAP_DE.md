# Öffentliche Roadmap

[English — Hauptsprache](ROADMAP.md) · [Italiano](ROADMAP_IT.md) · **Deutsch**

[Überblick](../README.de.md) · [Toolavio ausprobieren](https://toolavio.com/de/) · [Anwendungsfälle](USE_CASES_DE.md) · [Offizielle Produktupdates](https://toolavio.com/de/updates.html)

Diese Seite erklärt die Entwicklungsrichtung von Toolavio. Sie ist weder eine Release-Zusage noch ein Lieferplan oder eine Liste von Funktionen, die sich vollständig aus diesem Repository herunterladen lassen.

## Auf der Website verfügbar

Die Plattform bietet einen browserbasierten Werkzeugkatalog, Suche, kompatible Dateiübergabe, Flow, technische Ergebnisprüfungen, lokale Arbeitsbereiche, Favoriten und ausgewählte Offline-Pakete. Werkzeug, Eingabeformat, Browser und Funktionszugang bestimmen die Verfügbarkeit im jeweiligen Ablauf.

Die Startseite zeigt 12 einzelne Kategorien und direkt verlinkte Werkzeugkarten. Wenn der persönliche Bereich angezeigt wird, bleiben Zuletzt verwendet und Favoriten erreichbar. Die leere Favoritenansicht erklärt, wie du ein Werkzeug aus seinem Arbeitsbereich speicherst. [Erste Schritte ansehen](QUICK_START_DE.md).

Diese Liste fasst Produktfunktionen zusammen; sie zertifiziert nicht jede Eingabe, jeden Browser oder jedes Werkzeug. Die aktuelle Website und ihre Release-Hinweise bleiben die Referenz für veröffentlichte Änderungen.

## Aktuelle Produktprioritäten

**Häufige Aufgaben vereinfachen.** Die Operation direkt zugänglich machen, wiederholte Dateiauswahl reduzieren und verständliche Beschriftungen verwenden. Erweiterte Workflows sollen optional bleiben.

**Vertrauen in Ergebnisse verbessern.** Unabhängige Prüfungen erweitern, destruktive oder verlustbehaftete Umwandlungen beschreiben und Fehler verständlich machen. Eine strukturell gültige Datei belegt noch kein korrektes Dokument.

**Mobile Nutzung und Barrierefreiheit verbessern.** Kleine Bildschirmansichten, Touch-Bedienung, Tastaturnavigation, Ladehinweise und Download-Wege verfeinern.

**Sprachqualität verbessern.** Die bestehende mehrsprachige Erfahrung konsistent halten und Formulierungen, Anleitungen sowie formatspezifische Grenzen überarbeiten.

## Toolavio Core — geplante eigenständige Module

Geeignete bestehende Verarbeitungskomponenten sollen von der Website-Oberfläche getrennt und unabhängig testbar sowie wiederverwendbar werden. Zunächst ist die Verarbeitung von CSV, TSV und JSON vorgesehen.

Ein eigenständiges Modul braucht klare Ein- und Ausgabeverträge, dokumentierte Grenzen und unabhängige Tests, bevor es als verfügbar beschrieben wird. Hier werden weder Core-Quellpakete noch öffentliche Installationen über Paketmanager angeboten.

## Toolavio Action Engine — aktuelle Integration

**TAE 0.4.2 Build 1 / Toolavio 11.0.0 Build 2:** Free5 bettet die fünf ursprünglichen PDF-Werkzeuge in jede HTTPS-Website ohne Konto oder Domainfreigabe ein. Widget und Verwaltung unterstützen 17 Sprachen. Registrierte Websites behalten die Freigabe ihrer genauen Origin und die Aktivierung; ihr Katalog enthält 998 kompatible Einträge einschließlich der fünf Standardwerkzeuge. Weitere kompatible Werkzeuge müssen für jede Website ausdrücklich ausgewählt und gespeichert werden. Die Katalogkennzeichnung zertifiziert nicht jede Eingabe oder jeden Browser. Kameraaufnahme und Texterkennung aus Fotos sind ausgeschlossen. Die [TAE-Updates-Seite](https://toolavio.com/tae/updates.html?lang=de&return_lang=de) zeigt Komponentenversionen und bestätigten Veröffentlichungsstatus. Die Versionsprüfung im Footer betrifft nur die fünf kostenlosen PDF-Werkzeuge.

Free verwendet `/tae/free/embed.js`; Premium verwendet `/tae/premium/embed.js` mit den bestehenden Berechtigungen der registrierten Website. Der Katalog freigeschalteter Werkzeuge bietet Suche, Kategorien und ersetzende Seiten mit höchstens 12 Werkzeugen. Vorhandene `/tae/embed.js`-Codes bleiben kompatibel; Abrechnung und Autorisierungsprüfungen ändern sich nicht.

Beginne mit **generierten Code kopieren → in einen unterstützten HTML-Bereich einfügen → HTTPS-Seite veröffentlichen**. Beim Website-Kunden ist keine Anwendungs- oder Datenbankinstallation erforderlich. Die [Integrationsanleitung](../tae/README.de.md) erklärt beide Betriebsarten, Dateigrenzen und Netzwerkanfragen. Verarbeitungsmodule und Verwaltungscode bleiben privat.

## Was würde als Fortschritt gelten?

Fortschritt soll durch nutzbare Ergebnisse beschrieben werden, nicht durch Werkzeugzahlen oder neue Funktionsnamen. Die folgenden Punkte sind Abnahmeziele, keine bereits im gesamten Produkt erreichten Ergebnisse.

| Bereich | Ergebnis, das wir zeigen möchten |
| --- | --- |
| Erste Nutzung | Eine Person findet das passende Werkzeug und erledigt eine unterstützte Aufgabe, ohne die ganze Plattform lernen zu müssen. |
| Dateiübergabe | Kompatible Schritte verwenden Eingaben oder Zwischenergebnisse ohne unnötiges Herunterladen und erneutes Auswählen weiter. |
| Ausgabequalität | Repräsentative Ergebnisse werden gegen erwartete Inhalte geprüft; Umwandlungen und Grenzen sind klar beschrieben. |
| Mobile Nutzung | Hauptaktion, Einstellungen, Rückmeldungen und Ergebnis bleiben in den geprüften kleinen Ansichten nutzbar. |
| Wiederholte Arbeit | Eine unterstützte Vorlage lässt sich speichern, wieder öffnen, verstehen und mit anderen Eingaben nutzen. |
| Teilen | Eine empfangende Person kann einen unterstützten Ablauf mit eigenen Dateien nachbilden, ohne private Eingaben des Absenders zu erhalten. |
| Core-Extraktion | Ein ausgewähltes Modul funktioniert außerhalb der Website mit dokumentierten Abhängigkeiten und reproduzierbaren Tests. |
| TAE-Integration | Eine autorisierte externe Testseite kann eine unterstützte Operation ohne Konflikt mit der Hostseite einbetten und ausführen. |

Die Tabelle enthält keine festen Prozentziele, Liefertermine oder Zertifizierungen.

## Entwicklungsfolge

Das bestehende Produkt und die gehostete Integration sollen verbessert werden; ein kleines wiederverwendbares Datenmodul wird separat bewertet. Wiederverwendung muss praktisch belegt sein, bevor unabhängig gepflegte Kopien derselben Operationen entstehen.

Eine erfolgreiche CSV-/JSON-Extraktion macht nicht automatisch jedes PDF-, Bild- oder Multimedia-Modul portierbar. Ebenso belegt ein funktionierender Embed auf einer Testseite nicht die Kompatibilität mit jedem Content-Management-System.

**Core bleibt ein Entwicklungsvorhaben. TAE ist die oben beschriebene gehostete Integration.** Dieses Repository verteilt Integrationsloader und Anleitungen, keine privaten Verarbeitungsmodule oder Anwendungen.

## Öffentliche Vorstellung, nicht öffentliche Implementierung

Die Software und internen Entwicklungsunterlagen bleiben nicht öffentlich. Dieses Repository dient Erklärungen, Anleitungen und sicheren Rückmeldungen, nicht der Verteilung des Core oder des Website-Quellcodes.

## Hilf bei sinnvollen Prioritäten

[Schlage eine Verbesserung vor](https://github.com/Toolavio/Toolavio/issues/new?template=feature_request.yml): Beschreibe eine reale Aufgabe, die Schwierigkeit und das benötigte Ergebnis. Eine eingereichte Anfrage bedeutet keine Annahme oder geplante Veröffentlichung.

Hilfreiches Feedback zeigt, wo ein Ablauf unklar wird: bei Werkzeugwahl, Eingabe, Einstellungen, Ergebnisinterpretation oder Speichern. Nutze erfundene Beispiele. Kontodetails und Sicherheitsbedenken gehören in die privaten Kanäle aus [Support](../SUPPORT.de.md) und [Sicherheit](../SECURITY.de.md).

Beispiele für aktuell dokumentierte Abläufe stehen unter [Praktische Anwendungsfälle](USE_CASES_DE.md). Die tatsächliche Produkthistorie bleibt auf der offiziellen Website und wird hier nicht doppelt geführt.
