# 029 — Kartengruppen entfallen, das Template ist die Gruppierung

**Status:** Akzeptiert (2026-10-19)

## Kontext

Kartengruppen (ADR-011) und Templates ordnen dasselbe: Karten nach „Art". Die Gruppe war nur
eine Zuordnung ohne Wirkung auf Darstellung oder Druck; jede Karte hat ohnehin ein Template.
Zwei parallele Ordnungen kosten Pflege (Tabelle, API, Oberfläche, MCP) und verwirren bei der
Suche nach dem „richtigen" Filter.

## Optionen

- (a) **Beide behalten.** Keine Arbeit, aber doppelte Ordnung bleibt.
- (b) **Kartengruppen entfernen, Template als Gruppierung.** Die Kartenliste filtert per Chips
  nach den tatsächlich benutzten Templates und sortiert auf Wunsch nach Template.

## Entscheidung

**(b).** Migration `M013RemoveCardGroups` löscht `cards.card_group_id` samt Fremdschlüssel und
Index sowie die Tabelle `card_groups`. Bestehende Zuordnungen werden nicht migriert, die Karten
selbst bleiben unberührt. `/api/card-groups*` entfällt, ebenso `cardGroupId`/`cardGroupName` in
Kartenantworten und `cardGroups` in `/api/meta`. Die MCP-Werkzeuge für Gruppen entfallen.

## Konsequenzen

- Breaking API: Backend, Frontend und ein Neustart des MCP-Servers gehören zusammen.
- Keine Rückwärts-Migration; gelöschte Zuordnungen sind weg.
- Die Kartenliste bekommt Template-Chips und die Sortierung „Template" (Frontend-Phase).
