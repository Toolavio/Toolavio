<p align="center"><a href="https://toolavio.com/de/"><img src="assets/toolavio-mark.svg" alt="Toolavio" width="80" height="80"></a></p>

# Toolavio

[English — main](README.md) · [Italiano](README.it.md) · **Deutsch**

Dateien konvertieren, PDFs ordnen, Daten bereinigen und im Browser rechnen.

**[Toolavio ausprobieren →](https://toolavio.com/de/)** · **[5 kostenlose PDF-Werkzeuge ausprobieren](https://toolavio.com/tae/?lang=de)** · **[In deine Website einfügen](tae/README.de.md)**

Rund **1.000 Operationen · 12 Kategorien · 17 Oberflächensprachen**. Finde eine Operation, füge deine Eingabe hinzu, führe sie aus und lade das Ergebnis herunter oder kopiere es.

## Fünf kostenlose PDF-Werkzeuge auf deiner Website

PDF-Seiten zusammenführen, extrahieren, entfernen, drehen und neu ordnen. Free5 benötigt weder Konto noch Website-ID oder Domainfreigabe.

```html
<div id="toolavio-free"></div>
<script src="https://toolavio.com/tae/free/embed.js" data-container="toolavio-free" data-lang="de" async></script>
```

Füge beide Zeilen in einen unterstützten eigenen HTML-Bereich ein und veröffentliche die **HTTPS**-Seite. Die Website muss Toolavio-Skripte und Frames erlauben. Toolavio stellt die Werkzeuge bereit; auf deiner Website ist keine Anwendungs- oder Datenbankinstallation nötig.

[Vollständige Integrationsanleitung](tae/README.de.md) · [HTML-Beispiel](tae/example.html) · [Sprache und Startwerkzeug wählen](https://toolavio.com/tae/?lang=de)

**Demo auf einer externen Website:** [Free und Premium auf einer unabhängigen Seite ausprobieren](https://toolavio.github.io/Toolavio/tae/example.html?lang=de&mode=premium#demo). Die Seite lädt die offiziellen Toolavio-Widgets, wenn du Öffnen wählst. Ihre eigene Premium-Installation bietet eine Auswahl freigeschalteter Werkzeuge und ist auf die Demo-Origin beschränkt; sie schaltet keine Werkzeuge für deine eigene Website frei.

Premium ist die registrierte Integration: Der Operator muss die genaue HTTPS-Origin freigeben und die Werkzeuge für diese Website aktivieren. Der Katalog bietet Suche, verfügbare Kategorien und Seiten mit höchstens 12 Ergebnissen. Vorhandene `/tae/embed.js`-Codes funktionieren weiterhin. Premium führt keinen neuen Abonnementtarif ein und gewährt keinen Administratorzugang.

## Toolavio in der Anwendung

![Toolavio-Startseite mit Suche und Dateiauswahl auf Englisch](assets/screenshots/toolavio-home-en.jpg)

Toolavio-Startseite — tatsächliche englische Oberfläche.

![Fünf PDF-Werkzeuge und Dateiauswahl auf der englischen öffentlichen Free5-Seite](assets/screenshots/toolavio-tae-free5-en.jpg)

Free5 auf Toolavios öffentlicher Seite — tatsächliche englische Oberfläche.

## Mit einer Aufgabe beginnen

- **Werkzeug finden:** Suche nach deiner Aufgabe oder öffne eine Kategorie auf [Toolavio](https://toolavio.com/de/).
- **Ein Beispiel ausprobieren:** Folge dem [Schnellstart](docs/QUICK_START_DE.md) mit [fiktiven CSV- und JSON-Dateien](examples/README.de.md).
- **Ergebnis behalten:** Prüfe die Ausgabe und lade sie herunter oder kopiere sie. Bewahre die Originaldateien auf.

## Ein Dokument mit Toolavio Pro bearbeiten

[Pro kennenlernen](https://toolavio.com/pro/?lang=de) oder [PDF Studio mit einem erzeugten Demodokument ausprobieren](https://toolavio.com/pro/app/?demo=1&lang=de). Nimm unterstützte Änderungen vor, wähle **PDF erstellen**, lade das Ergebnis herunter und öffne es erneut. Die Demo erlaubt weder den Import persönlicher Dateien noch kostenpflichtigen Zugang. Sichtbare Unterschriften sind keine qualifizierten digitalen Signaturen.

## Aktuelle Version

**Toolavio 11.0.0 · Build 2.** Veröffentlicht: **2026-12-03T16:32:37.959Z (UTC)**; verifiziert: **2026-12-03T16:32:57.483Z (UTC)**. [Offizielle Updates](https://toolavio.com/de/updates.html) · [Zuvor dokumentierte Versionen](docs/RELEASE_HISTORY_DE.md).

Die Integration **TAE 0.4.2 · Build 1** hat eine [eigene Updates-Seite](https://toolavio.com/tae/updates.html?lang=de&return_lang=de), die Komponentenversionen und den bestätigten Veröffentlichungsstatus zeigt.

Einheitliche Werkzeugseiten, klarere Rückmeldungen der Schaltflächen, sicherere lokale Generatoren und kontrollierte Offline-Updates.

- Die 46 bestehenden und 954 erzeugten öffentlichen Werkzeugseiten verwenden gemeinsame Navigation, Breadcrumbs, Einstiegsinformationen, Datenschutzhinweise und Abstände.
- Die Passwort- und Passphrasenerzeugung stoppt, wenn sichere Zufallszahlen nicht verfügbar sind; Passwortalphabete mit weniger als zwei verschiedenen Zeichen werden abgelehnt.
- TAE-Arbeitsbereiche für PDF und Bilder halten Inhalte auf Smartphone und Desktop von den Rändern fern. Die Versionsprüfung im Footer betrifft ausschließlich die fünf PDF-Werkzeuge von TAE Free.
- Beim Aktualisieren der Pro-Geräteliste werden Fortschritt, Abschluss oder ein Hinweis zum erneuten Versuch angezeigt; die angezeigte Grenze stammt vom Kontodienst.
- Heruntergeladene Offlinepakete bleiben bei einem App-Update gespeichert. Ältere Pakete werden als veraltet markiert und brauchen einen ausdrücklichen, verifizierten Ersatz, bevor sie mit der neuen App verwendet werden können. Bei Abbruch oder Fehler bleibt die vorherige Kopie gespeichert. Favoriten, Vorlagen und lokale Projekte bleiben erhalten.

<a id="zuvor-dokumentierte-version--toolavio-1044-build-1"></a>
<a id="zuvor-dokumentierte-version--toolavio-1043-build-1"></a>
<a id="zuvor-dokumentierte-version--toolavio-1042-build-1"></a>
<a id="zuvor-dokumentierte-version"></a>

Die früheren Versionsabschnitte stehen jetzt im [Dokumentationsarchiv](docs/RELEASE_HISTORY_DE.md).

## Anleitungen und Hilfe

[Schnellstart](docs/QUICK_START_DE.md) · [Praktische Anwendungsfälle](docs/USE_CASES_DE.md) · [Funktionen](docs/FEATURES_DE.md) · [FAQ](docs/FAQ_DE.md) · [Projekt](docs/PROJECT_DE.md) · [Roadmap](docs/ROADMAP_DE.md)

[Ein reproduzierbares Problem melden](https://github.com/Toolavio/Toolavio/issues/new/choose) · [Support](SUPPORT.de.md) · [Sicherheit](SECURITY.de.md) · [Mitwirken](CONTRIBUTING.de.md)

Dieses Repository enthält öffentliche Anleitungen, fiktive Beispiele und den Integrationsloader. **Die Toolavio-Anwendung und ihre Verarbeitungsmodule bleiben nicht öffentlich.** Durch Klonen wird Toolavio nicht installiert. Veröffentliche keine privaten Dokumente oder Zugangsdaten in Issues.

## MIT-Lizenz der öffentlichen Integrationsdateien

Die [MIT-Lizenz](tae/LICENSE) gilt ausschließlich für diese fünf Dateien: [`tae/embed.js`](tae/embed.js), [`tae/example.html`](tae/example.html), [`tae/README.md`](tae/README.md), [`tae/README.it.md`](tae/README.it.md) und [`tae/README.de.md`](tae/README.de.md).

Die Toolavio-Anwendung, Verarbeitungsmodule, Server- und Verwaltungscode, der gehostete Dienst und Markenmaterial sind von dieser Freigabe ausgenommen. Die Zugangsregeln für Free5 und registrierte Installationen bleiben unverändert; die Lizenz aktiviert weder Werkzeuge noch Abonnements.

<details>
<summary>Mehr über Werkzeuge, Dateien, Pro, Integration und Datenschutz</summary>

## Eine Aufgabe erledigen

Auf der [Startseite](https://toolavio.com/de/) hast du drei einfache Einstiegsmöglichkeiten:

- **Suchen:** Beschreibe dein Ziel im Suchfeld und öffne den passenden Vorschlag.
- **Direkt auswählen:** Wähle eine Schnellaktion oder eine der 12 Kategorien. Jede Kategorie öffnet ihre eigene Werkzeugliste.
- **Mit einer Datei beginnen:** Wähle eine Datei aus oder ziehe sie in den vorgesehenen Bereich. Öffne anschließend ein Werkzeug, das dieses Format unterstützt. Prüfe im Arbeitsbereich, ob die Datei übernommen wurde.

Stelle die benötigten Optionen ein, führe die Aktion aus und prüfe das Ergebnis. Lade herunter, was du behalten möchtest.

[Das passende Werkzeug finden](docs/QUICK_START_DE.md)

Für eine einzelne Operation musst du das Workflow-System nicht erlernen. Viele öffentliche Werkzeuge funktionieren ohne Konto.

| Deine Aufgabe | Hier beginnen |
| --- | --- |
| Dokumente zusammenführen oder ordnen | [PDF-Werkzeuge](https://toolavio.com/de/pdf/) |
| Bildgröße oder Bildformat ändern | [Bildwerkzeuge](https://toolavio.com/de/images/) |
| Unterschiede zwischen Tabellen finden | [CSV-Dateien vergleichen](https://toolavio.com/de/spreadsheet/compare-csv-files/) |
| JSON lesbar formatieren und Daten erhalten | [JSON formatieren](https://toolavio.com/de/developer/json-format/) |
| Kompatible Operationen verbinden | [Toolavio Flow](https://toolavio.com/de/flow/) |
| Unterstützte Werkzeuge offline vorbereiten | [Offline-Pakete](https://toolavio.com/de/offline/) |

Probiere die [kleinen fiktiven CSV- und JSON-Dateien](examples/README.de.md) oder folge den [praktischen Anleitungen](docs/USE_CASES_DE.md).

## Mit dem Ergebnis weiterarbeiten

Suche und Universal Drop helfen, passende Operationen zu finden. Flow verbindet unterstützte Schritte; My Toolavio bietet Favoriten und zuletzt verwendete Werkzeuge. Private Vault kann unterstützte Inhalte ausdrücklich im selben Browser speichern. Einen Workflow zu teilen übermittelt eine Vorgehensweise; das Teilen einer Ergebnisdatei ist eine separate Aktion.

Wenn dein persönlicher Bereich auf der Startseite angezeigt wird, kannst du zwischen **Zuletzt verwendet** und **Favoriten** wechseln, auch wenn eine der Listen leer ist. Die zuletzt verwendeten Werkzeuge hängen davon ab, ob der Verlauf eingeschaltet ist.

Öffne ein Werkzeug und wähle im Arbeitsbereich **☆ Zu Favoriten hinzufügen**. Danach findest du es auf der Startseite unter **Favoriten** wieder. Ein Favorit speichert eine Verknüpfung zum Werkzeug, nicht deine Datei oder dein Ergebnis.

[Die acht Funktionen kennenlernen](docs/FEATURES_DE.md). Verfügbarkeit hängt von Operation, Format, Browser und Zugriffsrechten ab. Eine technische Prüfung bestätigt nicht automatisch jeden Aspekt des Inhalts.

## Toolavio Pro

Pro bietet einen eigenen Dokumentbereich und PDF Studio: unterstützte Seitenorganisation, Text und sichtbare Unterschriften hinzufügen, Anmerkungen, Vorlagen und Dokumentabläufe.

In Pro führt **Anmelden** zum Kontozugang.

Bearbeite die Datei in PDF Studio, wähle **PDF erstellen**, lade die vorbereitete Datei herunter und öffne sie erneut. Die öffentliche Demo dient zum Ausprobieren des Ablaufs und schaltet kein kostenpflichtiges Konto frei.

**[Pro und aktuelle Tarife ansehen](https://toolavio.com/pro/?lang=de)** · [Öffentliche Demo öffnen](https://toolavio.com/pro/app/?demo=1&lang=de)

Die Demo gewährt keinen kostenpflichtigen Zugang. Sichtbare Unterschriften sind keine qualifizierten digitalen Signaturen. Text hinzuzufügen bedeutet nicht, jeden vorhandenen PDF-Text umzuschreiben. Prüfe die Erkennung sensibler Daten und wichtige Exporte. Aktuelle Tarife, Kontovoraussetzungen und Bedingungen stehen auf Toolavio.com.


## Toolavio TAE — Werkzeuge auf deiner Website

Wähle die passende Betriebsart:

- **Free5:** PDF-Seiten zusammenführen, extrahieren, entfernen, drehen und neu ordnen — auf jeder HTTPS-Website, ohne Konto, Website-ID oder Domainfreigabe. Alle fünf Werkzeuge bleiben verfügbar; Startwerkzeug und Widget-Sprache sind wählbar.
- **Registrierte Installation:** Der zuständige Operator gibt die genaue HTTPS-Origin frei und aktiviert die Website. Der Katalog enthält 998 kompatible Einträge einschließlich der fünf Standardwerkzeuge. Weitere kompatible Werkzeuge müssen für diese Website ausdrücklich ausgewählt und gespeichert werden; Free-Code schaltet sie nicht frei. Diese Anzahl zertifiziert nicht jede Eingabe, jeden Browser oder jede Operation. Kameraaufnahme und Texterkennung aus Fotos sind in diesem eingebetteten Katalog ausgeschlossen.

**[Installationsanleitung](tae/README.de.md)** · [Free5-Codebeispiel](tae/example.html) · [Codegenerator öffnen](https://toolavio.com/tae/?lang=de)

### Free5 in drei Schritten

1. Öffne den Generator, wähle Sprache und Startwerkzeug und kopiere den vollständigen Code.
2. Füge Container und Skript im unterstützten Bereich für eigenes HTML deiner Website ein. Erlaube Toolavio-Skripte und Frames.
3. Veröffentliche die HTTPS-Seite, öffne sie außerhalb des Editors und teste eine kleine fiktive PDF-Datei. Bewahre das Original auf und prüfe den Download.

Du installierst keine Anwendung oder Datenbank beim Website-Kunden. CMS-Berechtigungen und Sicherheitsregeln gelten weiterhin. Loader und Kundenanleitungen sind öffentlich; Verarbeitungsmodule, Server und Verwaltungscode bleiben privat. Ein Pro-Konto gewährt keinen Administratorzugang, und das Kopieren des Free-Codes löst keine automatische Zahlung aus.

Dateiinhalte werden lokal verarbeitet; das Laden von Ressourcen und Zugriffsprüfungen benötigt weiterhin Netzwerkanfragen. Die geschützte Free-Statistik zeigt vom Browser gemeldete HTTPS-Origins, erste/letzte Aktivität und Fünf-Minuten-Aggregate als Schätzwerte — keine Personen oder bestätigten Installationen. Die Anleitung erläutert Datenfelder, DNT/GPC und die Regel für 90 Tage Inaktivität. Toolavio Core bleibt ein separates Entwicklungsvorhaben; hier wird kein installierbares Core-Paket angeboten.

## Dateien, Datenschutz und Offline-Nutzung

Werkzeuge mit lokaler Verarbeitung bearbeiten Dateiinhalte im Browser. Seiten, Bibliotheken, Kontodienste und TAE-Zugriffsprüfungen benötigen weiterhin Netzwerkanfragen. TAE benötigt eine Verbindung. Unterstützte Offline-Pakete der Hauptplattform müssen zuvor online vorbereitet werden.

Bewahre Originale auf und prüfe wichtige Ergebnisse. Browserspeicher ist kein garantiertes Backup. Lies die [FAQ](docs/FAQ_DE.md), die [Datenschutzhinweise](https://toolavio.com/de/privacy.html) und die Grenzen jedes Werkzeugs.

## Anleitungen, Updates und Unterstützung

[Das Projekt](docs/PROJECT_DE.md) · [Funktionsübersicht](docs/FEATURES_DE.md) · [Roadmap](docs/ROADMAP_DE.md) · [Offizielle Produktupdates](https://toolavio.com/de/updates.html)

[Melde ein reproduzierbares Problem](https://github.com/Toolavio/Toolavio/issues/new/choose) mit fiktiven Daten. Für Konten und vertrauliche Anliegen nutze [Support](SUPPORT.de.md). Melde mögliche Schwachstellen privat gemäß [Sicherheit](SECURITY.de.md). Veröffentliche keine Kundendateien, Zugangsdaten oder privaten Softwarearchive.

Englisch ist die Hauptsprache der Dokumentation; Italienisch und Deutsch sind oben verlinkt. Dokumentationscommits sind keine Anwendungsreleases. Dieses Repository gewährt keine Open-Source-Lizenz für die nicht öffentliche Toolavio-Anwendung und verändert keine Drittanbieter-Lizenzen.

</details>
