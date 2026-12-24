# The Architecture Delta · Unternehmensregister

**Aktueller Stand v0.2 · Freigegebene Baseline vom 23.12.2026**
Die deutsche Energie- und Infrastrukturgruppe ist vollständig fiktiv. Für Website und neue Experimente gilt das [Unternehmensprofil v0.2](Unternehmensprofil-v0.2.md) zusammen mit diesem Register. v0.1 bleibt als historischer Stand erhalten.

## Versionsverlauf

| Datum | Eintrag | Version | Gegenstand und Begründung | Nachweis |
| --- | --- | --- | --- | --- |
| 23.12.2026 | D-001 | Erstaufnahme → v0.1 | Ausgangslage für spätere Vergleiche erfasst. Alle vier Bereiche bleiben inhaltlich unverändert. | Chapter 0, Abschnitte 01–07. Abgleich mit der [Startseite](../../src/pages/index.astro) bei Git-Stand 58dceb7. |
| 23.12.2026 | D-002 | v0.1 → v0.2 | Falkenried Energy Systems SE als gemeinsame Grundlage für Website und Versuche übernommen. | Redaktionelle Freigabe vom 23.12.2026 und [Änderungsnachweis](Unternehmensprofil-v0.2.md). Keine Messung. |

Quelle im übergeordneten Projektordner ist „Enterprise AI Transformation — Chapter 0.md“, Arbeitsentwurf v0.1. SHA-256 der gelesenen Fassung ist `d8d946864ae09516e11f41deaad485ffdd7a3ffb0ae32af38ef9c5a59ab79790`.

## v0.1 · Szenarioannahmen

### Organisation · Chapter 0, 01 und 03

| Standort | Mitarbeitende | Aufgaben |
| --- | ---: | --- |
| Region Stuttgart | 2.500 | Hauptsitz, Konzernfunktionen, Engineering, Entwicklung und Hauptwerk für komplette Anlagen |
| Nürnberg | 800 | Komponenten und Schaltschränke |
| Leipzig | 600 | Montage, Logistik und Ersatzteile |
| Europäische Tochtergesellschaften | 1.100 | Vertrieb, Projekte, Außendienst und Anlagenbetrieb |
| **Gesamt** | **5.000** | **Drei deutsche Werke und europäische Töchter** |

Dem Vorstand unterstehen die vier operativen Bereiche über den COO. Der CFO verantwortet Finanzen, Controlling und Einkauf, der CHRO die Personalfunktion und der CIO Anwendungen, Cloud, Daten und IT-Sicherheit. Legal, Compliance und HSEQ sind beim Vorstand angesiedelt. Die interne Revision berichtet unabhängig an das Aufsichtsgremium. Die Geschäftsbereiche und Landesgesellschaften verantworten ihre Projekte und Ergebnisse vor Ort. Der Konzern setzt Standards.

### Geschäftsmodell · Chapter 0, 01–02

Die Gruppe beliefert Versorger, Stadtwerke, Industrie, öffentliche Einrichtungen, Rechenzentren und Gewerbeparks. Übernahmen haben zum europäischen Wachstum beigetragen.

| Bereich | Leistung | Erlöse bzw. interne Leistungen |
| --- | --- | --- |
| Engineering & Construction | Planung und schlüsselfertiger Bau | Projektverträge mit Meilensteinen |
| Industrial Manufacturing | Module, Schaltschränke und Komponenten | Produktverkauf und interne Lieferungen |
| Maintenance & Field Services | Inspektion, Wartung, Reparatur und Modernisierung | Serviceverträge, Einsatzstunden und Ersatzteile |
| Energy & Asset Operations | Finanzierung, Eigentum und Betrieb eigener Anlagen | Langfristige Versorgungsverträge |

### Prozesse · Chapter 0, 02 und 04

Nach einer Anfrage oder Ausschreibung plant das Engineering die Anlage. Die Werke fertigen Standardmodule auf Lager oder auf Bestellung und entwickeln kundenspezifische Anlagen auftragsbezogen. Aus CAD und Stücklisten übernimmt das ERP die Planungsdaten für Material, Einkauf und Fertigungsaufträge. Auf Fertigung und Montage folgt die Prüfung. Bei Mängeln geht der Auftrag zur Nacharbeit und erneuten Prüfung zurück. Nach Freigabe folgen Lieferung, Installation, Inbetriebnahme und dokumentierte Übergabe. Betriebserfahrungen fließen ins Engineering zurück.

**Beispielfall Prozesswärme für einen Lebensmittelhersteller**

| Vertragsweg | Eigentum und Betrieb | Bei einer defekten Pumpe zu klären |
| --- | --- | --- |
| Der Kunde kauft die Anlage und bezieht Wartung. | Die Anlage gehört dem Kunden. Die Gruppe übernimmt die vereinbarte Wartung. | Deckt der Vertrag den Austausch ab? Wann muss der Kunde zustimmen? |
| Der Kunde kauft Wärme. | Die Gruppe besitzt und betreibt die Anlage und trägt im Beispiel das Lieferrisiko. | Wer darf intern den Austausch beauftragen? Welche Versorgungszusagen gelten? |

Die [Startseite](../../src/pages/index.astro) illustriert den Unterschied mit einem Pumpenausfall. Aus dem Eigentum allein lässt sich keine Freigabeberechtigung ableiten. Die Vertragsklauseln und Entscheidungsbefugnisse bleiben offen.

### Systemlandschaft · Chapter 0, 05–07

| Domäne | Ausgangslage |
| --- | --- |
| ERP und Vertrieb | SAP ECC im eigenen Rechenzentrum für Kernprozesse, Einkauf und Finanzen. Die Migration auf S/4HANA läuft. Älteres CRM und lokale ERP-Lösungen bestehen fort. |
| Engineering und Fertigung | CAD/PLM, lokale Dateien, standortspezifische MES, Maschinenanbindung und teilweise manuelle Rückmeldungen |
| Service und Betrieb | Ticketsysteme, separates Asset Management und abgeschottete OT. Nur begrenzte, kontrollierte Leseexporte aus der OT ins Data Warehouse. |
| Daten und Berichte | Lokales SQL-Data-Warehouse mit Daten aus ERP, MES und Vertrieb. Ausgewählte Daten werden für einen Azure-Piloten repliziert. Power BI dient dem Reporting. |
| Infrastruktur und Zusammenarbeit | Eigene Rechenzentren, hybride Cloud, Active Directory, Entra ID, M365, Teams, SharePoint sowie IT-Service- und Sicherheitsprozesse |
| KI und Steuerung | Einzelne Piloten. Ein konzernweites Betriebsmodell, ein etabliertes KI-Labor und eine standardisierte produktive Agentenplattform fehlen. |

Der Vorstand erwartet messbaren Nutzen. Der CIO soll die Modernisierung beschleunigen. Laufender Betrieb, Sicherheitsaufgaben, uneinheitliche Systeme und ungeklärte Datenverantwortung binden Kapazität.

### Offene Festlegungen

Name, Gründungsdatum, Finanzzahlen und Rechtsstruktur bleiben offen. Österreich, Polen und Benelux sind Vorschläge. Für Stückzahlen, Durchlaufzeiten und Ausschussquoten gibt es noch keine festgelegten Ausgangswerte.

## v0.2 · Szenarioannahmen

Vorgänger ist v0.1. Unveränderte Angaben gelten fort. Das [Unternehmensprofil v0.2](Unternehmensprofil-v0.2.md) legt die Geschichte ab 1974, Eigentumsverhältnisse, Rollen, Finanzzahlen und Planwerte fest.

### Organisation

| Standort | Mitarbeitende | Schwerpunkt |
| --- | ---: | --- |
| Region Stuttgart | 2.500 | Konzernfunktionen, Engineering, Entwicklung und Hauptwerk |
| Nürnberg | 800 | Komponenten und Schaltschränke |
| Leipzig | 600 | Montage, Logistik und Ersatzteile |
| Wien | 350 | Vertrieb, Engineering und Service |
| Breslau | 450 | Engineering und Außendienst |
| Rotterdam | 200 | Anlagenbetrieb und Industrieprojekte |
| Antwerpen | 100 | Anlagenbetrieb und Service |
| **Gesamt** | **5.000** | **3.900 in Deutschland, 1.100 im europäischen Ausland** |

Falkenried Energy Systems SE hat ihren Sitz in der Region Stuttgart. Die bisherige Berichtsstruktur bleibt erhalten. Die 180 Beschäftigten der sechs IT-Teams sind in der Gesamtzahl enthalten.

### Ergänzungen zum Vorgänger

- Geschäftsmodell · Die vier Bereiche bleiben bestehen. Der angenommene Konzernumsatz 2026 beträgt 1.350 Mio. Euro, das EBIT 67,5 Mio. Euro.
- Prozesse · Sechs Übergaben konkretisieren den Pumpenfall. Beide Vertragswege bleiben erhalten.
- Systeme · Die bestehende IT-Landschaft bleibt erhalten. Die Zuordnung zu Prozessschritten und das IT-Jahresbudget von 40,5 Mio. Euro ergänzen sie.

### Offene Festlegungen

Offen bleiben die Rechtsformen der Tochtergesellschaften, die verbindlichen Quellen für Verträge und Vollmachten sowie Stückzahlen, Durchlaufzeiten, Ausschussquoten und Fehlerkosten.

## Experimentregister

**Stand 23.12.2026** · In den abgeglichenen Quellen sind keine ausgeführten Tests mit Messwerten dokumentiert. Die Ersatzteilsuche in Sekunden ist eine Annahme der Startseite. Auch die im Szenario erwähnten KI-Piloten liefern keine Messwerte für diese Fallstudie.

Für jeden ausgeführten Versuch erhält das Register eine eigene E-Nummer mit Datum, Szenarioversion, Hypothese, Prozess, Vergleichsverfahren, Testdaten und Umfang, Umgebung, reproduzierbaren Schritten, Messgrößen, beobachteten Werten, Grenzen und Link zum Laufprotokoll. Synthetisch gesetzte Vergleichswerte werden ausdrücklich gekennzeichnet. Tests verwenden synthetische Daten und isolierte Testsysteme ohne Zugriff auf Produktionssysteme, reale Kundendaten oder Anlagensteuerungen.

Ein gemessener Wert gilt für den dokumentierten Testaufbau. Aussagen über Einsparungen, Akzeptanz oder Wirkung im Unternehmen lassen sich daraus allein nicht ableiten.

## Fortschreibung

1. Vorschläge mit der betroffenen Version und den offenen Fragen erfassen. Bis zur Entscheidung gilt der bisherige Stand.
2. Bei einer Entscheidung die nächste D-Nummer vergeben. Datum, alte und neue Fassung, Begründung, Quelle und gegebenenfalls E-Nummer festhalten. Auswirkungen auf Organisation, Geschäftsmodell, Prozesse und Systeme einzeln prüfen. Auch unveränderte Bereiche benennen.
3. Für jede übernommene fachliche Änderung einen neuen Versionsabschnitt anfügen und oben den aktuellen Stand aktualisieren. Frühere Fassungen bleiben erhalten. Neue Abschnitte nennen die Vorgängerversion und die geänderten Annahmen. Unveränderte Annahmen gelten fort.
4. Betroffene Architekturkarte, Artikel und Folien mit der jeweiligen Version abgleichen. Eine Messung allein ändert weder die Fallstudie noch die veröffentlichte Website.
