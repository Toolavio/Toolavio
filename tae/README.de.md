# Toolavio Action Engine — Integration in eine Website

**Toolavio 11.0.1 Build 1 / TAE 0.4.2 Build 1. Veröffentlicht: 2026-12-06T09:54:42.012Z (UTC); verifiziert: 2026-12-06T09:54:58.016Z (UTC).** Siehe [Toolavio-Updates](https://toolavio.com/de/updates.html) und [TAE-Updates](https://toolavio.com/tae/updates.html?lang=de&return_lang=de).

Free und Premium haben getrennte Einbettungscodes. Free behält die fünf PDF-Werkzeuge; Premium zeigt nur die für die registrierte Website freigeschalteten Werkzeuge mit Suche, verfügbaren Kategorien und höchstens 12 Ergebnissen pro Seite. Vorhandene Codes funktionieren weiterhin.

Premium zeigt die Werkzeugnavigation auf breiten Bildschirmen neben dem Arbeitsbereich. Auf kleinen Bildschirmen lässt sich die Werkzeugliste einklappen; das aktuelle Werkzeug bleibt sichtbar. Ein erneuter Klick auf das aktuelle Werkzeug erhält Eingaben, Optionen und Ergebnis. Werkzeugauswahl, Dateifunktionen und Sprachauswahl bleiben deaktiviert, bis das Widget bereit ist.

TAE 0.4.2 ergänzt eine eigene Updates-Seite. In Free5 zeigt die Versionsprüfung im Footer Fortschritt und Ergebnis ausschließlich für die fünf kostenlosen PDF-Werkzeuge; sie zertifiziert nicht den registrierten Katalog. Die Aktualisierung der Pro-Geräteliste zeigt Fortschritt, Abschluss oder einen Hinweis zum erneuten Versuch und ist vom eingebetteten Widget getrennt.

[English — main](README.md) · [Italiano](README.it.md) · **Deutsch**

[Toolavio TAE öffnen](https://toolavio.com/tae/?lang=de) oder den [Toolavio-Hauptkatalog](https://toolavio.com/de/) nutzen. Diese Kundenanleitung erklärt den öffentlichen Einbettungscode. Sie verteilt weder private Anwendung und Verarbeitungsmodule noch Administratorkonten.

[Die fünf Werkzeuge sofort nutzen](#use-now) · [In deine Website einfügen](#copy-installation) · [Weitere Werkzeuge anfragen](#additional-tools)

**Demo auf einer externen Website:** [Free und Premium auf einer unabhängigen Seite ausprobieren](https://toolavio.github.io/Toolavio/tae/example.html?lang=de&mode=premium#demo). Die Seite lädt die offiziellen Toolavio-Widgets, wenn du Öffnen wählst. Ihre eigene Premium-Installation bietet eine Auswahl freigeschalteter Werkzeuge und ist auf die Demo-Origin beschränkt; sie schaltet keine Werkzeuge für deine eigene Website frei.

<a id="use-now"></a>
## Die fünf Werkzeuge sofort nutzen

1. [Toolavio TAE](https://toolavio.com/tae/?lang=de) öffnen und eine der fünf unten aufgeführten PDF-Aufgaben wählen. Ein Konto ist nicht nötig.
2. PDF-Dateien auswählen und die für die Aufgabe benötigten Seiten, Reihenfolge oder Drehung einstellen. Zum Zusammenführen mindestens zwei Dateien auswählen.
3. Die Hauptschaltfläche der Aufgabe drücken, das Ergebnis prüfen und **PDF herunterladen** wählen. Den Download erneut öffnen und die Seiten prüfen. Die Originaldateien bleiben unverändert.

Suche und Kategorie sind optional; die fünf Free-Werkzeuge bleiben direkt verfügbar. Im eingebetteten Widget öffnet **Zurück zu Toolavio** einen neuen Tab. Das aktuelle Widget bleibt dabei geöffnet. Dadurch wird kein Konto erstellt und kein Zusatzwerkzeug freigeschaltet.

## Fünf kostenlose PDF-Werkzeuge

Der Free5-Modus bettet alle fünf ursprünglichen PDF-Werkzeuge in jede HTTPS-Website ein, ohne Toolavio-Konto, Website-Registrierung oder Domainfreigabe.

| Werkzeug | Ergebnis | Optional zuerst angezeigtes Werkzeug, `data-tool` |
| --- | --- | --- |
| PDFs zusammenführen | Eine PDF mit Dokumenten in der gewählten Reihenfolge. | `merge-pdf` |
| Seiten extrahieren | Eine PDF mit den gewählten Seiten in der angegebenen Reihenfolge. | `extract-pdf` |
| Seiten entfernen | Eine PDF ohne die angegebenen Seiten. | `remove-pdf` |
| Seiten drehen | Eine PDF mit den eingestellten Seitendrehungen. | `rotate-pdf` |
| Seiten neu ordnen | Eine PDF in der angegebenen Reihenfolge. | `reorder-pdf` |

Diese fünf Funktionen bearbeiten PDF-Seiten, ohne sie in Seitenbilder umzuwandeln. Sie fügen kein PDF-Wasserzeichen hinzu. Bewahre Originale auf und prüfe das Ergebnis.

<a id="copy-installation"></a>
## Kostenlosen Einbettungscode kopieren

1. **Kopieren.** Den [TAE-Codegenerator](https://toolavio.com/tae/?lang=de) öffnen, Widgetsprache und erstes Werkzeug wählen und den vollständigen Code kopieren.
2. **Einfügen.** Container und Skript in den vorgesehenen eigenen HTML-Bereich des CMS einfügen. Der Bereich muss JavaScript ausführen; ein Text-, Markdown- oder Codeanzeigeblock genügt nicht. Auf der gespeicherten Seite müssen sowohl `<div>` als auch `<script>` erhalten bleiben. Toolavio-Skripte und Frames zulassen.
3. **Veröffentlichen und testen.** Die HTTPS-Seite speichern oder veröffentlichen, außerhalb des Editors öffnen und mit einer kleinen fiktiven PDF testen. Das Original aufbewahren und den Download prüfen.

Du musst weder die Anwendung installieren noch eine Kundendatenbank einrichten. Free5 benötigt eine HTTPS-Seite, die Toolavio-Skript und Frame erlaubt. Weitere kompatible Werkzeuge brauchen eine registrierte Installation und eine ausdrückliche Auswahl pro Website.

```html
<div id="toolavio-free"></div>
<script src="https://toolavio.com/tae/free/embed.js" data-container="toolavio-free" data-lang="de" async></script>
```

- `/tae/free/embed.js` begrenzt das Widget auf die fünf kostenlosen PDF-Werkzeuge. Füge weder Website-ID noch Administratorzugangsdaten hinzu. Vorhandener `/tae/embed.js`-Code mit `data-mode="free"` bleibt kompatibel.
- `data-container` muss zur Container-ID passen. Verwende für mehrere Widgets verschiedene, jeweils passende IDs.
- `data-lang` unterstützt `en`, `de`, `it`, `es`, `fr`, `pt`, `nl`, `pl`, `tr`, `ru`, `ja`, `zh`, `ar`, `hi`, `id`, `ko`, `sq`; bei einem unbekannten Wert wird Englisch verwendet.
- `data-tool` ist optional und akzeptiert die fünf IDs aus der Tabelle. Es ändert nur das zuerst angezeigte Werkzeug: **alle fünf bleiben verfügbar**. Ohne dieses Attribut beginnt das Widget mit dem Zusammenführen von PDFs.

Der Generator befindet sich auf Toolavios öffentlicher Seite, nicht im Kundenwidget. Ist automatisches Kopieren nicht möglich, wird der Code zum manuellen Kopieren ausgewählt. Füge das wirkliche Skript in die Seite ein, nicht maskierten HTML-Text, eine `file:`-Datei oder eine Chatvorschau.

<a id="additional-tools"></a>
## Premium: registrierte Installation

1. **Aktivierung anfragen.** Bitte den Toolavio-Operator, die genaue HTTPS-Origin freizugeben und die Werkzeuge für die Website zu aktivieren.
2. **Kopieren.** Verwende den vollständigen Premium-Code des Operators einschließlich der öffentlichen Website-ID.
3. **Einfügen, veröffentlichen und testen.** Füge beide Zeilen in den unterstützten HTML-Bereich ein, veröffentliche die HTTPS-Seite und teste sie außerhalb des Editors mit fiktiven Eingaben.

Der registrierte Katalog enthält **1.000 Einträge, von denen 998 als mit der eingebetteten Laufzeit kompatibel markiert sind**. Die fünf ursprünglichen PDF-Werkzeuge zählen zu diesen 998 und bleiben die einzigen Standardauswahlen. Andere kompatible Werkzeuge muss der zuständige Toolavio-Operator für jede Website ausdrücklich auswählen und speichern. Katalogkompatibilität ist keine unabhängige Zertifizierung jeder Funktion, jedes Dokuments, Browsers oder jeder Sprache. Kameraaufnahme und Texterkennung aus Fotos sind in dieser eingebetteten Aktualisierung ausgeschlossen.

Es erscheinen nur die für diese Website freigeschalteten Werkzeuge. Suche und Kategorien filtern diese Werkzeuge. Jede Seite enthält höchstens 12 Ergebnisse; ein Seitenwechsel ersetzt die Liste, statt sie zu verlängern. Ausgewähltes Werkzeug und Dateien bleiben erhalten; die Navigation ändert keine Berechtigungen.

Bitte den Operator, die genaue HTTPS-Origin freizugeben und die registrierte Installation zu aktivieren. Ein DNS-Besitznachweis ist nicht erforderlich; die Freigabe ist eine ausdrückliche Zugriffsentscheidung. Ein anderes Protokoll, ein anderer Hostname oder Port ist eine andere Origin. `www` ist nicht automatisch eingeschlossen. Ein Toolavio-Pro-Konto gewährt keinen Administratorzugang.

Verwende den vom Operator bereitgestellten registrierten Code. Der folgende Platzhalter ist bewusst keine aktive Website-ID:

```html
<div id="toolavio-action"></div>
<script src="https://toolavio.com/tae/premium/embed.js" data-container="toolavio-action" data-site-id="REPLACE_WITH_SITE_ID_FROM_OPERATOR" data-lang="de" async></script>
```

`data-site-id` ist eine öffentliche Installationskennung, kein Passwort. `/tae/premium/embed.js` benötigt eine registrierte Installation und verwendet nur deren freigeschaltete Werkzeuge; setze nicht `data-mode="free"`. Ein optionales `data-tool` muss ein freigeschaltetes Werkzeug bezeichnen. Eine abgewiesene oder gelöschte registrierte Installation wechselt nicht heimlich zu Free. Vorhandene `/tae/embed.js`-Codes bleiben in ihrem bisherigen gültigen Free- oder registrierten Modus kompatibel. Die getrennten Integrationscodes sind kein neuer Abonnementtarif.

Mit **E-Mail vorbereiten** kann der Operator die Anleitung als Entwurf bereitstellen. Er prüft und versendet sie manuell in seiner eigenen Mail-App; Kopieren ist ebenfalls möglich. Toolavio sendet die Nachricht nicht automatisch. Sperrung, Ablaufdatum, Werkzeugänderung oder **Website löschen** greifen für registrierten Code bei nachfolgenden Zugriffsprüfungen. Eine Löschung entfernt Installation und Origins, während Kunde und Aktivitätsprotokoll erhalten bleiben. Diese Maßnahmen sperren weder den getrennten öffentlichen Free5-Modus noch löschen sie heruntergeladene Dateien.

## HTTPS, CMS und Sicherheitsrichtlinie

Die einbettende Seite muss HTTPS verwenden sowie Skripte und Frames von `https://toolavio.com` zulassen. Erlaube diese Origin in den passenden `script-src`- und `frame-src`-Direktiven der vorhandenen Content Security Policy, ohne die Richtlinie pauschal zu öffnen. Das Iframe wendet seine eigene Richtlinie auf Ressourcen, lokale Worker und Verarbeitungsmodule an. Lass die Sandbox des Loaders unverändert und bette die Verwaltung nicht ein.

CMS-Berechtigungen, Einwilligungseinstellungen und Page Builder können Skripte entfernen oder einen vorgesehenen Bereich für eigenen Code verlangen. Prüfe die gespeicherte, veröffentlichte Seite, nicht nur die Editorvorschau. Universelle Kompatibilität mit WordPress, Shopify oder physischen Geräten wird nicht bescheinigt. Sende bei dynamischem Entfernen eines Widgets zuvor `tae:destroy` an seinen Container, um die Loader-Listener freizugeben.

Entfernt das CMS das Skript oder erlaubt es dort kein JavaScript, nutze seine vorgesehene Funktion für eigenen Code oder frage die Website-Administration. Ein Loader, der nicht ausgeführt wird, kann keine eigene Fehlermeldung anzeigen. Alternativ kannst du einen normalen Link einfügen: [Kostenlose PDF-Werkzeuge auf Toolavio öffnen](https://toolavio.com/tae/?lang=de). Der Link öffnet Toolavio und bettet das Widget nicht ein.

## Nutzung, Datenschutz und Grenzen

Werkzeug wählen → Eingabe auswählen → Operation einstellen → ausführen → prüfen → herunterladen. Änderungen an Seiten, Reihenfolge oder Drehung machen das frühere native PDF-Ergebnis ungültig. Die Wiederverwendung von Dateien hängt von Werkzeug und Eingabeformat ab. Eine angebotene Abbrechen-Aktion beendet den aktiven Vorgang. Prüfe das Ergebnis vor der Nutzung unabhängig.

Für die **fünf nativen PDF-Werkzeuge** gelten **10 Dateien, insgesamt 64 MiB und 300 Seiten**. Andere Katalogwerkzeuge haben eigene Eingabeformate und Grenzen; die PDF-Grenzen gelten nicht für den gesamten Katalog. Beschädigte PDFs sowie erkannte Verschlüsselung, interaktive Formulare oder Signaturberechtigungen können zur Ablehnung führen. Das ist keine universelle Signaturprüfung und garantiert nicht den Erhalt jedes Lesezeichens, Anhangs, Kommentars, Metadatenfelds oder jeder PDF-Sonderstruktur.

Die fünf PDF-Funktionen verarbeiten Inhalt, Dateinamen und Ergebnisse lokal, ohne sie zur Verarbeitung hochzuladen. Der Browser fordert trotzdem Loader, Frame, Bibliotheken und technische Konfiguration/Freigaben von Toolavio an. Bei Einbettungen enthalten diese Anfragen die HTTPS-Origin der Hostseite und gegebenenfalls die Werkzeug-ID; der registrierte Modus verwendet zusätzlich die öffentliche Website-ID. Toolavio und dessen Hosting erhalten übliche Verbindungsmetadaten. Nachrichten an die Hostseite betreffen Bereitschaft und Größe, nicht PDF-Inhalte. Behaupte nicht, dass keinerlei Daten übertragen werden.

Free-Widget-Anfragen können zur Website-Statistik von Toolavio beitragen: vom Browser gemeldete HTTPS-Origin, erste und letzte Aktivität sowie geschätzte, pro Fünf-Minuten-Fenster deduplizierte Zähler. Sie identifizieren keine Personen und bestätigen keine Installationen. In diesen Zählern werden keine Dateidaten, Besucher-IP-Adressen oder Cookie-Kennungen gespeichert; DNT und GPC werden berücksichtigt. Seit 90 Tagen inaktive Origins werden aus der Statistik ausgeschlossen; die technische Bereinigung erfolgt schrittweise bei Prüfungen. Aktivität vor Einführung des Zählers wird nicht nachträglich rekonstruiert. Ein Datenbank- oder Erfassungsfehler blockiert die fünf kostenlosen Operationen nicht.

TAE benötigt eine Internetverbindung und ist von den Offline-Paketen der Hauptplattform getrennt. Auch Dienste und Datenschutzhinweise der Hostwebsite gelten. Lies die [Datenschutzhinweise](https://toolavio.com/de/privacy.html).

## Fehlerbehebung und Hilfe

1. Prüfe bei Free HTTPS, `/tae/free/embed.js`, passende Container-ID und das Fehlen von `data-site-id`. Vorhandene generische Free-Codes benötigen weiterhin `data-mode="free"`.
2. Prüfe bei registriertem Code mit dem Operator genaue freigegebene Origin, aktive Installation, Ablaufdatum und Werkzeuge.
3. Prüfe Verbindung, Skript-/Frame-Richtlinie und CMS-Filter und versuche es erneut. Entferne keine Zugriffskontrollen und verschleiere eine verweigerte registrierte Installation nicht durch einen Moduswechsel.
4. Lies bei einer abgelehnten PDF die konkrete Meldung und teste eine kleine fiktive PDF. Öffne Downloads erneut und prüfe Seitenzahl, Reihenfolge, Inhalt und Drehungen.

Wende dich mit der öffentlichen Seiten-URL, dem Modus und nicht vertraulichen Reproduktionsschritten an deinen Operator oder [contact@toolavio.com](mailto:contact@toolavio.com). Füge den vom CMS tatsächlich gespeicherten öffentlichen Einbettungscode, Browser und Gerät sowie die sichtbare Meldung oder einen Screenshot hinzu. Keine Passwörter, Anmeldelinks oder Kundendateien. Eine öffentliche Website-ID ist nur im registrierten Modus relevant. Veröffentliche keine Zugangsdaten, Kundendokumente oder privaten Softwarearchive. Eine erfolgreiche eigenständige Nutzung zertifiziert nicht die Integration eines bestimmten Kunden.

## Lizenz der öffentlichen Integrationsdateien

Die [MIT-Lizenz](LICENSE) gilt ausschließlich für diese fünf öffentlichen Integrationsdateien: `embed.js`, `example.html`, `README.md`, `README.it.md` und `README.de.md`. Sie erlaubt Wiederverwendung, Änderung und kommerzielle Weiterverbreitung unter Beibehaltung der vorgeschriebenen Hinweise.

Nicht umfasst sind die private Toolavio-Anwendung, Verarbeitungsmodule, Server- oder Verwaltungscode, der gehostete Dienst, Komponenten Dritter und Markenmaterial außerhalb dieser fünf Dateien. Sie gewährt weder Dienstzugang noch Aktivierungen oder Abonnementrechte und impliziert keine Billigung einer Markennutzung. Die Zugangsregeln für Free5 und registrierte Installationen bleiben unverändert.
