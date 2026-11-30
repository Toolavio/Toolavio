# Toolavio Action Engine — Anleitung zur PDF-Integration

[English — main](README.md) · [Italiano](README.it.md) · **Deutsch**

Fünf PDF-Werkzeuge in eine autorisierte Website einbetten. [Den gehosteten TAE-Arbeitsbereich öffnen](https://toolavio.com/tae/?lang=de) oder den [Toolavio-Hauptkatalog nutzen](https://toolavio.com/de/).

Der gehostete Dienst ist verfügbar. Für die Einbettung wird weiterhin eine konfigurierte, vom Operator freigegebene und aktive Installation für den genauen Ursprung der Website benötigt. Diese Anleitung richtet sich an Website-Betreiber, die den Integrationscode erhalten. Sie enthält weder PDF-Module noch Verwaltungsanwendung oder selbst hostbare Distribution. Tatsächliche Produktreleases stehen in den [Toolavio Updates](https://toolavio.com/de/updates.html); diese Dokumentation ist kein Software-Release.

## Modulversion und Anmeldung

Diese Anleitung bezieht sich auf **TAE 0.2.0 · Build 1** mit **Toolavio 10.3.0 · Build 1**. Der oben verlinkte offizielle Updateverlauf dokumentiert die veröffentlichten Änderungen.

Der Fußbereich der Plattform verlinkt TAE und TAE Admin. TAE Admin hat eine getrennte geschützte Anmeldung für den zuständigen Betreiber; ein Toolavio-Pro-Konto gewährt keinen TAE-Verwaltungszugang. Website-Betreiber, die den generierten Einbettungscode erhalten, benötigen diesen Administratorzugang nicht. Die TAE-Oberfläche unterstützt Englisch, Italienisch und Deutsch und zeigt ihre Modulversion getrennt von der Plattformversion an.

## Unterstützte Werkzeuge

| Werkzeug | Ergebnis | Optionales `data-tool` |
| --- | --- | --- |
| PDFs zusammenführen | Eine PDF mit den Dokumenten in der gewählten Reihenfolge. | `merge-pdf` |
| Seiten extrahieren | Eine PDF mit den ausgewählten Seiten. | `extract-pdf` |
| Seiten entfernen | Eine PDF ohne die angegebenen Seiten. | `remove-pdf` |
| Seiten drehen | Eine PDF mit den eingestellten Seitendrehungen. | `rotate-pdf` |
| Seiten neu ordnen | Eine PDF in der angegebenen Reihenfolge. | `reorder-pdf` |

Die Operationen bearbeiten PDF-Seiten, ohne sie in Seitenbilder umzuwandeln. Komprimierung, OCR, Schwärzung, Bildkonvertierung und das Umschreiben vorhandener Texte gehören nicht zu diesem TAE-Umfang. Die Hauptplattform behält ihren umfangreicheren Katalog.

## Vor der Einbettung

Bitte den zuständigen Toolavio-Operator, die Werkzeuge und den genauen HTTPS-Ursprung ausdrücklich freizugeben und die Installation zu aktivieren. Der neue Ablauf verlangt weder DNS-Änderungen noch einen automatischen Besitznachweis. Der Operator verantwortet die Freigabe; eine hinzugefügte Adresse wird nicht automatisch zugelassen. Ein anderes Protokoll, ein anderer Hostname oder Port ist ein anderer Ursprung. Eine zusätzliche `www`-Variante ist nicht automatisch freigegeben.

Nach der Aktivierung stellt der Operator den generierten Code bereit. Website-Betreiber benötigen zum Einbetten kein Administratorpasswort. Für Installationszugang wende dich an den Anbieter deines Codes oder an [contact@toolavio.com](mailto:contact@toolavio.com).

Vorhandene, noch gültige Freigaben bleiben bis zum gespeicherten Ablaufdatum nutzbar. Abgelaufene oder ausstehende Adressen erhalten keinen automatischen Zugriff. Neue Operatorfreigaben haben kein getrenntes Ablaufdatum der Domainprüfung; der Operator kann jedoch ein optionales Ablaufdatum der Installation setzen.

Über den oben verlinkten gehosteten TAE-Arbeitsbereich kannst du zunächst **Ohne Domain testen**. Die bestehenden fünf PDF-Werkzeuge laufen auf Toolavio. Dabei wird keine Installation angelegt und keine Einbettung auf einer anderen Website freigegeben.

Mit **E-Mail vorbereiten** kann der Operator Anleitung und vollständigen öffentlichen Code bereitstellen. Er prüft und versendet den Entwurf manuell in seiner eigenen E-Mail-App; lange Nachrichten können kopiert werden. Toolavio versendet die Nachricht nicht automatisch und verlangt darin keine Administratorzugangsdaten.

## Generierten Code einfügen

Füge Container und Skript an der gewünschten Stelle ein. Verwende den Code deiner Installation. Der folgende Platzhalter ist bewusst keine aktive Website-ID:

```html
<div id="toolavio-action"></div>
<script
  src="https://toolavio.com/tae/embed.js"
  data-container="toolavio-action"
  data-site-id="REPLACE_WITH_SITE_ID_FROM_OPERATOR"
  data-lang="de"
  data-tool="merge-pdf"
  async>
</script>
```

- `data-container` bezeichnet den vorhandenen Container. Verwende für jede Instanz eine eindeutige ID.
- `data-site-id` ist die **öffentliche Kennung** der Installation, kein Passwort. Sie autorisiert keinen anderen Ursprung.
- `data-lang` unterstützt `en`, `it` und `de`; die Standardsprache ist Englisch.
- `data-tool` ist optional. Es wählt ein freigegebenes Werkzeug aus der Tabelle und kann keine gesperrten Werkzeuge aktivieren.

Stelle die Seite über HTTPS bereit, nicht als `file:` oder Chat-Vorschau. Bevor der Code Dateien verarbeiten kann, benötigt er eine autorisierte Installation. Verändere den öffentlichen Loader nicht, um eine Zugriffsverweigerung zu umgehen.

Bei einer Content Security Policy muss der Toolavio-Ursprung für Skript und Frame innerhalb der vorhandenen Richtlinie erlaubt sein. Ersetze sie nicht durch eine unbeschränkte Richtlinie. CMS-Skriptregeln, Einwilligungssysteme und Page Builder können zusätzliche Einstellungen erfordern. Eine universelle WordPress- oder Shopify-Kompatibilität wird nicht zugesagt.

## Eingebetteten Arbeitsbereich nutzen

Werkzeug wählen → PDFs auswählen → Seiten oder Drehung einstellen → ausführen → prüfen → herunterladen.

Beim Wechsel zwischen kompatiblen Operationen können ausgewählte Dateien weiterverwendet werden. Bewahre Originale auf und prüfe wichtige Exporte. Wo angeboten, beendet Abbrechen einen aktiven Vorgang. Bereits heruntergeladene Dateien bleiben unter deiner Kontrolle.

## Dateien, Anfragen und Grenzen

PDF-Inhalte, Dateinamen und Ergebnisse werden lokal verarbeitet. Weder die PDF-Operation noch die Nachrichten des Loaders an die Hostseite senden sie an Toolavio. Der Browser fordert jedoch Skripte, Bibliotheken, Frame und Installationsfreigaben an. TAE benötigt deshalb eine Verbindung und ist von den Offline-Paketen der Hauptplattform getrennt. Auch Dienste und Datenschutzhinweise der Hostwebsite gelten weiterhin.

Grenzen: **10 Dateien, zusammen 64 MiB und 300 Seiten**. Beschädigte Dateien sowie erkannte Verschlüsselung, interaktive Formulare oder Signaturberechtigungen können zur Ablehnung führen. Die Erkennung ist keine universelle kryptografische Signaturprüfung. Der Erhalt von Lesezeichen, Anhängen, Anmerkungen, Metadaten, Signaturen und sämtlichen PDF-Sonderstrukturen ist nicht garantiert. Technische Prüfungen ersetzen keine inhaltliche und visuelle Kontrolle.

## Wenn die Werkzeuge nicht starten

1. Prüfe den genauen autorisierten HTTPS-Ursprung und die generierte Website-ID.
2. Frage den Operator, ob die Installation aktiv und das Werkzeug freigegeben ist.
3. Prüfe Verbindung sowie Skript- und Frame-Richtlinien und wiederhole die Initialisierung.
4. Lies bei einer abgelehnten PDF den Grund und teste eine kleine fiktive PDF, bevor du einen Fehler meldest.

Sperrungen und Werkzeugänderungen greifen bei nachfolgenden Zugriffsprüfungen. Mit **Website löschen** kann der Operator die benannte Installation samt Adressen bestätigen und dauerhaft entfernen. Konfiguration und zugelassene Origins werden gelöscht; Kunde und Aktivitätsprotokoll bleiben erhalten. Der alte Code wird bei nachfolgenden Prüfungen abgewiesen. Abbrechen ändert nichts. Diese Verwaltungsaktionen löschen keine bereits heruntergeladenen Dateien. Domainfreigaben sind kein DRM und die öffentliche Kennung ist kein Geheimnis.

Der Loader prüft Nachrichtenursprung, Frame-Fenster und Instanzkanal bei Bereitschafts- und Größenmeldungen. Dieses Protokoll legt keine PDF-Inhalte offen. Entfernt eine Anwendung einen Embed dynamisch, sende vorher `tae:destroy` an den Container, damit die Loader-Listener entfernt werden.

## Umfang und Hilfe

Diese Anleitung beschreibt die fünf veröffentlichten Werkzeuge. Sie zertifiziert nicht jede PDF, jeden Browser, jedes physische Gerät oder Kunden-CMS. Eine erfolgreiche eigenständige Operation beweist nicht die korrekte Konfiguration einer bestimmten Kundenwebsite. Prüfe diese Integration separat mit fiktiven Dokumenten.

Lies die [Datenschutzhinweise](https://toolavio.com/de/privacy.html) und [offiziellen Updates](https://toolavio.com/de/updates.html). Vertrauliche Installationsfragen gehören an den Operator oder [contact@toolavio.com](mailto:contact@toolavio.com). Veröffentliche keine Zugangsdaten, Kundendokumente oder privaten Softwarearchive. Der öffentliche Loader gewährt keine Rechte an Toolavios privaten Verarbeitungsmodulen.
