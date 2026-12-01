# Toolavio Action Engine — Integration in eine Website

**Toolavio 10.4.0 Build 1 / TAE 0.3.0 Build 1. Veröffentlicht: 2026-12-01T02:55:53.922Z (UTC).** Siehe [offizielle Updates](https://toolavio.com/de/updates.html).

[English — main](README.md) · [Italiano](README.it.md) · **Deutsch**

[Toolavio TAE öffnen](https://toolavio.com/tae/?lang=de) oder den [Toolavio-Hauptkatalog](https://toolavio.com/de/) nutzen. Diese Kundenanleitung erklärt den öffentlichen Einbettungscode. Sie verteilt weder private Anwendung und Verarbeitungsmodule noch Administratorkonten.

## Fünf kostenlose PDF-Werkzeuge

Der Free5-Modus bettet alle fünf ursprünglichen PDF-Werkzeuge in jede HTTPS-Website ein, ohne Toolavio-Konto, Website-Registrierung oder Domainfreigabe.

| Werkzeug | Ergebnis | Optional zuerst angezeigtes Werkzeug, `data-tool` |
| --- | --- | --- |
| PDFs zusammenführen | Eine PDF mit Dokumenten in der gewählten Reihenfolge. | `merge-pdf` |
| Seiten extrahieren | Eine PDF mit den gewählten Seiten in der angegebenen Reihenfolge. | `extract-pdf` |
| Seiten entfernen | Eine PDF ohne die angegebenen Seiten. | `remove-pdf` |
| Seiten drehen | Eine PDF mit den eingestellten Seitendrehungen. | `rotate-pdf` |
| Seiten neu ordnen | Eine PDF in der angegebenen Reihenfolge. | `reorder-pdf` |

Diese fünf Funktionen bearbeiten PDF-Seiten, ohne sie in Seitenbilder umzuwandeln. Sie fügen kein PDF-Wasserzeichen hinzu. Bewahren Sie Originale auf und prüfen Sie das Ergebnis.

## Kostenlosen Einbettungscode kopieren

1. Öffne den [TAE-Codegenerator](https://toolavio.com/tae/?lang=de), wähle Widgetsprache und erstes Werkzeug und kopiere den vollständigen Code.
2. Füge Container und Skript in den vorgesehenen eigenen HTML-Bereich deiner Website ein. Erlaube Toolavio-Skripte und Frames.
3. Veröffentliche die HTTPS-Seite, öffne sie außerhalb des Editors und teste eine kleine fiktive PDF. Bewahre das Original auf und prüfe den Download.

Du musst weder die Anwendung installieren noch eine Kundendatenbank einrichten. Free5 benötigt eine HTTPS-Seite, die Toolavio-Skript und Frame erlaubt. Weitere kompatible Werkzeuge brauchen eine registrierte Installation und eine ausdrückliche Auswahl pro Website.

```html
<div id="toolavio-free"></div>
<script src="https://toolavio.com/tae/embed.js" data-mode="free" data-container="toolavio-free" data-lang="de" async></script>
```

- `data-mode="free"` wählt Free5. Fügen Sie weder Website-ID noch Administratorzugangsdaten hinzu.
- `data-container` muss zur Container-ID passen. Verwenden Sie für mehrere Widgets verschiedene, jeweils passende IDs.
- `data-lang` unterstützt `en`, `de`, `it`, `es`, `fr`, `pt`, `nl`, `pl`, `tr`, `ru`, `ja`, `zh`, `ar`, `hi`, `id`, `ko`, `sq`; bei einem unbekannten Wert wird Englisch verwendet.
- `data-tool` ist optional und akzeptiert die fünf IDs aus der Tabelle. Es ändert nur das zuerst angezeigte Werkzeug: **alle fünf bleiben verfügbar**. Ohne dieses Attribut beginnt das Widget mit dem Zusammenführen von PDFs.

Der Generator befindet sich auf Toolavios öffentlicher Seite, nicht im Kundenwidget. Ist automatisches Kopieren nicht möglich, wird der Code zum manuellen Kopieren ausgewählt. Fügen Sie das wirkliche Skript in die Seite ein, nicht maskierten HTML-Text, eine `file:`-Datei oder eine Chatvorschau.

## Weitere Werkzeuge: registrierte Installation

Der registrierte Katalog enthält **1.000 Einträge, von denen 998 als mit der eingebetteten Laufzeit kompatibel markiert sind**. Die fünf ursprünglichen PDF-Werkzeuge zählen zu diesen 998 und bleiben die einzigen Standardauswahlen. Andere kompatible Werkzeuge muss der zuständige Toolavio-Operator für jede Website ausdrücklich auswählen und speichern. Katalogkompatibilität ist keine unabhängige Zertifizierung jeder Funktion, jedes Dokuments, Browsers oder jeder Sprache. Kameraaufnahme und Texterkennung aus Fotos sind in dieser eingebetteten Aktualisierung ausgeschlossen.

Bitten Sie den Operator, die genaue HTTPS-Origin freizugeben und die registrierte Installation zu aktivieren. Ein DNS-Besitznachweis ist nicht erforderlich; die Freigabe ist eine ausdrückliche Zugriffsentscheidung. Ein anderes Protokoll, ein anderer Hostname oder Port ist eine andere Origin. `www` ist nicht automatisch eingeschlossen. Ein Toolavio-Pro-Konto gewährt keinen Administratorzugang.

Verwenden Sie den vom Operator bereitgestellten registrierten Code. Der folgende Platzhalter ist bewusst keine aktive Website-ID:

```html
<div id="toolavio-action"></div>
<script src="https://toolavio.com/tae/embed.js" data-container="toolavio-action" data-site-id="REPLACE_WITH_SITE_ID_FROM_OPERATOR" data-lang="de" async></script>
```

`data-site-id` ist eine öffentliche Installationskennung, kein Passwort. Ohne `data-mode="free"` verwendet der Code die registrierte Installation und nur deren freigeschaltete Werkzeuge. Ein optionales `data-tool` muss ein freigeschaltetes Werkzeug bezeichnen. Registrierter und Free5-Code bleiben getrennt: Eine abgewiesene oder gelöschte registrierte Installation wechselt nicht heimlich zu Free5, und kostenloser Code schaltet keine Zusatzwerkzeuge automatisch frei.

Mit **E-Mail vorbereiten** kann der Operator die Anleitung als Entwurf bereitstellen. Er prüft und versendet sie manuell in seiner eigenen Mail-App; Kopieren ist ebenfalls möglich. Toolavio sendet die Nachricht nicht automatisch. Sperrung, Ablaufdatum, Werkzeugänderung oder **Website löschen** greifen für registrierten Code bei nachfolgenden Zugriffsprüfungen. Eine Löschung entfernt Installation und Origins, während Kunde und Aktivitätsprotokoll erhalten bleiben. Diese Maßnahmen sperren weder den getrennten öffentlichen Free5-Modus noch löschen sie heruntergeladene Dateien.

## HTTPS, CMS und Sicherheitsrichtlinie

Die einbettende Seite muss HTTPS verwenden sowie Skripte und Frames von `https://toolavio.com` zulassen. Erlauben Sie diese Origin in den passenden `script-src`- und `frame-src`-Direktiven der vorhandenen Content Security Policy, ohne die Richtlinie pauschal zu öffnen. Das Iframe wendet seine eigene Richtlinie auf Ressourcen, lokale Worker und Verarbeitungsmodule an. Lassen Sie die Sandbox des Loaders unverändert und betten Sie die Verwaltung nicht ein.

CMS-Berechtigungen, Einwilligungseinstellungen und Page Builder können Skripte entfernen oder einen vorgesehenen Bereich für eigenen Code verlangen. Prüfen Sie die gespeicherte, veröffentlichte Seite, nicht nur die Editorvorschau. Universelle Kompatibilität mit WordPress, Shopify oder physischen Geräten wird nicht bescheinigt. Senden Sie bei dynamischem Entfernen eines Widgets zuvor `tae:destroy` an seinen Container, um die Loader-Listener freizugeben.

## Nutzung, Datenschutz und Grenzen

Werkzeug wählen → Eingabe auswählen → Operation einstellen → ausführen → prüfen → herunterladen. Änderungen an Seiten, Reihenfolge oder Drehung machen das frühere native PDF-Ergebnis ungültig. Die Wiederverwendung von Dateien hängt von Werkzeug und Eingabeformat ab. Eine angebotene Abbrechen-Aktion beendet den aktiven Vorgang. Prüfen Sie das Ergebnis vor der Nutzung unabhängig.

Für die **fünf nativen PDF-Werkzeuge** gelten **10 Dateien, insgesamt 64 MiB und 300 Seiten**. Andere Katalogwerkzeuge haben eigene Eingabeformate und Grenzen; die PDF-Grenzen gelten nicht für den gesamten Katalog. Beschädigte PDFs sowie erkannte Verschlüsselung, interaktive Formulare oder Signaturberechtigungen können zur Ablehnung führen. Das ist keine universelle Signaturprüfung und garantiert nicht den Erhalt jedes Lesezeichens, Anhangs, Kommentars, Metadatenfelds oder jeder PDF-Sonderstruktur.

Die fünf PDF-Funktionen verarbeiten Inhalt, Dateinamen und Ergebnisse lokal, ohne sie zur Verarbeitung hochzuladen. Der Browser fordert trotzdem Loader, Frame, Bibliotheken und technische Konfiguration/Freigaben von Toolavio an. Bei Einbettungen enthalten diese Anfragen die HTTPS-Origin der Hostseite und gegebenenfalls die Werkzeug-ID; der registrierte Modus verwendet zusätzlich die öffentliche Website-ID. Toolavio und dessen Hosting erhalten übliche Verbindungsmetadaten. Nachrichten an die Hostseite betreffen Bereitschaft und Größe, nicht PDF-Inhalte. Behaupten Sie nicht, dass keinerlei Daten übertragen werden.

Free-Widget-Anfragen können zur Website-Statistik von Toolavio beitragen: vom Browser gemeldete HTTPS-Origin, erste und letzte Aktivität sowie geschätzte, pro Fünf-Minuten-Fenster deduplizierte Zähler. Sie identifizieren keine Personen und bestätigen keine Installationen. In diesen Zählern werden keine Dateidaten, Besucher-IP-Adressen oder Cookie-Kennungen gespeichert; DNT und GPC werden berücksichtigt. Seit 90 Tagen inaktive Origins werden aus der Statistik ausgeschlossen; die technische Bereinigung erfolgt schrittweise bei Prüfungen. Die Erfassung beginnt mit dem gehosteten Update und rekonstruiert keine Vergangenheit. Ein Datenbank- oder Erfassungsfehler blockiert die fünf kostenlosen Operationen nicht.

TAE benötigt eine Internetverbindung und ist von den Offline-Paketen der Hauptplattform getrennt. Auch Dienste und Datenschutzhinweise der Hostwebsite gelten. Lesen Sie die [Datenschutzhinweise](https://toolavio.com/de/privacy.html).

## Fehlerbehebung und Hilfe

1. Prüfen Sie bei Free5 HTTPS, `data-mode="free"`, passende Container-ID und das Fehlen von `data-site-id`.
2. Prüfen Sie bei registriertem Code mit dem Operator genaue freigegebene Origin, aktive Installation, Ablaufdatum und Werkzeuge.
3. Prüfen Sie Verbindung, Skript-/Frame-Richtlinie und CMS-Filter und versuchen Sie es erneut. Entfernen Sie keine Zugriffskontrollen und verschleiern Sie eine verweigerte registrierte Installation nicht durch einen Moduswechsel.
4. Lesen Sie bei einer abgelehnten PDF die konkrete Meldung und testen Sie eine kleine fiktive PDF. Öffnen Sie Downloads erneut und prüfen Sie Seitenzahl, Reihenfolge, Inhalt und Drehungen.

Wenden Sie sich an Ihren Operator oder [contact@toolavio.com](mailto:contact@toolavio.com), mit öffentlicher Seiten-URL, Modus und nicht vertraulichen Reproduktionsschritten. Eine öffentliche Website-ID ist nur im registrierten Modus relevant. Veröffentlichen Sie keine Zugangsdaten, Kundendokumente oder privaten Softwarearchive. Eine erfolgreiche eigenständige Nutzung zertifiziert nicht die Integration eines bestimmten Kunden.
