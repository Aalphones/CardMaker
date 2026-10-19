# Kartengruppen entfernen — Template ist die Gruppierung

Kartengruppen und Templates ordnen dasselbe: Karten nach „Art". Die Kartengruppe fliegt komplett raus (Tabelle, API, Oberfläche, MCP). Als Ersatz ordnet das Template: Die Kartenliste bekommt Filter-Chips mit den **tatsächlich benutzten** Templates und eine Sortierung „Template".

## Entscheidungen (alle gefallen, keine offenen Gabelungen)

- **Daten werden gelöscht, nicht migriert.** Migration `M013RemoveCardGroups` entfernt `cards.card_group_id` samt FK/Index und löscht die Tabelle `card_groups`. Keine Rückwärts-Migration. Bestehende Gruppenzuordnungen sind danach weg (Karten selbst bleiben unberührt).
- **Chips ersetzen Dropdown.** Die Template-Auswahl (`<select>`) in der Kartenliste entfällt, die Chips übernehmen: „Alle" + je ein Chip pro Template, das mindestens eine Karte hat (Anzahl am Chip). Kein „Ohne Gruppe"-Chip mehr (jede Karte hat ein Template).
- **Gruppierung = Sortierung „Template"** (nach Templatename A–Z, innerhalb zuletzt geändert zuerst). Keine Zwischenüberschriften im Raster. Alternative (verworfen): Abschnitts-Überschriften je Template — mehr Markup, kaum Mehrwert neben den Chips.
- **Chip-Zahlen** zählen auf Basis der Suche (wie bisher bei den Gruppen-Chips). Der Query-Parameter `?group=` entfällt ersatzlos; es gibt keinen Ersatz-Parameter.
- **Startseite** (`''`) leitet auf `cards` statt `card-groups` um.
- **Breaking API:** `/api/card-groups*` verschwindet, `cardGroupId`/`cardGroupName` verschwinden aus Kartenantworten und `/api/meta.cardGroups`. Backend + Frontend gehen mit `deploy.cmd` zusammen raus; MCP-Server danach neu starten.
- ADR-029 anlegen: „Kartengruppen entfallen, Template ist die Gruppierung" (ADR-011 Zeile 45 mit Verweis ergänzen).

## Verstanden (Chesterton)

- `card_groups`/`card_group_id`: reine Zuordnung, ohne Wirkung auf Rendering oder Druck (models.md, `ON DELETE SET NULL`). Nichts hängt funktional daran.
- Gruppen-Chips/Sortierung „group" in `cards-list.ts`: nur Anzeige-Filter. Der Template-Filter existiert schon (`templateFilter`) und wird zu den Chips umgebaut.
- Nicht anfassen: Konva-„Group", Angular `formBuilder.group`, `role="group"`, SQL `GROUP BY`, „Rendering-Gruppen" in `docs/conventions/stack.md` — gleichnamig, anderes Thema.

## Phase 1 — Backend + MCP (standard)

Kontext lesen: `docs/models.md`, `docs/routes.md`, `docs/conventions/php.md`, `docs/conventions/mcp.md`, `backend/src/Migrations/M012ExtendAssetKind.php` (Muster: Klasse mit `up(PDO $pdo)`).

- [x] `backend/src/Migrations/M013RemoveCardGroups.php`: `ALTER TABLE cards DROP FOREIGN KEY fk_cards_card_group_id`, `DROP INDEX idx_cards_card_group_id`, `DROP COLUMN card_group_id`, dann `DROP TABLE card_groups`. Reihenfolge einhalten (FK zuerst).
- [x] Löschen: `Controllers/CardGroupController.php`, `Services/CardGroupService.php`, `Repositories/CardGroupRepository.php`, `Validators/CardGroupValidator.php`.
- [x] `public/index.php`: Imports (Z. 8, 27, 38), `$cardGroupService`, Repository/Service-Erzeugung (Z. ~143–178), Übergabe an Card-Service/Controller (Z. ~213, ~318), Routen `/api/card-groups*` (Z. ~252–256), Container-Eintrag `CardGroupController` (Z. ~342) entfernen.
- [x] `CardRepository.php`: `card_group_id` aus `COLUMNS`, create/update; `cg.name AS card_group_name` und `LEFT JOIN card_groups` aus dem Select; `countByGroup()`; `cardGroupId`/`cardGroupName` aus beiden Mappings (Summary, Detail).
- [x] `CardService.php`: Import/Injektion `CardGroupRepository`, `card_group_id` in create/update/duplicate (Z. ~121), `guardCardGroupExists()`. Konstruktor-Aufruf in `index.php` anpassen.
- [x] `CardValidator.php`: `card_group_id` in validate/validateForUpdate, `validatedCardGroupId()`, Doku-Kommentar (Z. 12).
- [x] `MetaService.php`: Import + Block `cardGroups` (Z. 81–83). `TemplateValidator.php:31` Kommentar „gleiches Muster wie CardGroupValidator" umformulieren.
- [x] MCP: `server.py` — Tools `find_card_group`, `create_card_group`, `update_card_group` löschen; Parameter `card_group_id` aus `find_card`, `create_card`, `update_card` (inkl. Weitergabe `cardGroupId`) und Doku `get_state` (Z. 102); `client.py` — `get_card_groups`, `post_card_group`, `patch_card_group`; `meta.py` — `validate_card_group_payload`; `state_cache.py` — `cardGroups`-Eintrag (Z. 4/30/35); `search.py:3` Kommentar; `mcp/README.md` (Z. 69–72, 83–86, 98).
- [x] Docs: `models.md` (Abschnitt `card_groups`, Spalte, SET-NULL-Absatz, Z. 10–11 Beispiel auf anderes Feld ändern, z. B. `template_id` → `templateId`), `routes.md` (Abschnitt Kartengruppen, Meta, Kartenfelder), `conventions/mcp.md` (Z. 28–39, 51, 59, 74), `decisions/025` (Kurzfassung Kartengruppen), ADR-029 neu, ADR-011 Verweis.

AK Phase 1:
- Migrationslauf auf frischer Kopie der DB läuft durch; `SHOW TABLES` zeigt kein `card_groups`, `cards` hat keine Spalte `card_group_id`.
- `GET /api/card-groups` → 404. `GET /api/cards` und `GET /api/cards/{id}` liefern kein `cardGroupId`/`cardGroupName`. `GET /api/meta` hat kein `cardGroups`.
- Karte anlegen, ändern, duplizieren per API funktioniert.
- `Grep` nach `card_group|CardGroup|cardGroup|card-group` in `backend/src` (ohne Migrations M004/M008/M013) und `mcp/` ohne Treffer.
- MCP-Server startet, `get_state` liefert ohne Gruppen.

## Phase 2 — Frontend + Doku (standard)

Kontext lesen: `docs/conventions/angular.md`, `state-management.md`, `css.md`; Referenz für Chip-Optik: bestehende `.cards-list__chip*` in `cards-list.scss`.

- [ ] Löschen: Ordner `frontend/src/app/features/card-groups/` und `frontend/src/app/store/card-groups/`.
- [x] `app.routes.ts`: Routen `card-groups*` weg, Redirect `''` → `cards`. `app.config.ts`: `cardGroupsFeature`/`CardGroupsEffects` (Import, `provideState`, Effects-Liste) weg.
- [x] `shell.html`: Seitenspalten-Eintrag „Kartengruppen" (Z. ~63/81) und Tab „Gruppen" (Z. ~213/229) weg; `shell.scss:172` `repeat(5, 1fr)` → `repeat(4, 1fr)`.
- [x] `store/cards/cards.actions.ts`: `cardGroupId`/`cardGroupName` aus Summary (Z. 37–38), Detail/Eingabe (Z. 47, 60), Kommentar Z. 80; `cards.effects.ts:43` Kommentar.
- [x] `cards-list.ts`: `GroupFilter`/`groupFilter`/`groupChips`/`CardGroupsFacade`/Query-Parameter-`group`-Block/`compareByGroup` entfernen. Neu: `templateChips` (computed): `{ id: 'all' | number, label, count }` — „Alle" + jedes Template aus `templates.summaries()` mit `count > 0`, gezählt über die nur suchgefilterten Karten (Zähler über **Suche**, nicht über das Template-Filter selbst, sonst springen die Zahlen). Chip-Auswahl setzt das bestehende `templateFilter` (`'all' | number`); `onTemplateFilterChange` und das Dropdown entfallen, Methode `selectTemplateChip(id)`. Ist das gewählte Template durch Suche auf 0 gefallen, bleibt der Chip sichtbar (aktiver Chip wird immer angezeigt). `SortMode`: `'group'` → `'template'`, sortiert `templateName` (de) dann `updatedAt` absteigend.
- [x] `cards-list.html`: Template-Dropdown (Z. 54–62) weg, Sortier-Option „Kartengruppe" → „Template" (Z. 68), Chips-Block (Z. 73–85) auf `templateChips()`/`templateFilter()`, Kachel-Meta (Z. 103) nur `{{ item.templateName }}`, Tabellenspalte „Kartengruppe" (Kopf Z. 275, Zelle Z. 287) weg, `colspan` 5 → 4. `cards-list.scss`: unbenutzte `__filter-template`-Regeln entfernen, Filterzeile bei 2 statt 3 Feldern prüfen (Suche + Sortierung).
- [x] `card-editor.html` Z. 203–208 (Select „Kartengruppe") und `card-editor.ts` (Z. ~53–54 Import, 142 inject, 204 Form-Control, 340 ensureLoaded, 599–602 `onCardGroupChange`, 858 patchValue, 970 Speichern) entfernen.
- [x] Docs: `AGENTS.md` Z. 13 (Kartengruppe aus der Aufzählung), `README.md` Z. 6/100, `docs/PROJECT.md` (Z. 8, 23, 32, 100, 122), `glossary.md` (Z. 9–11, 35), `code-map.md` (Z. 26, 46, 62–67, 77, 248, 264, 268, 272), `clients.md` (Z. 28–35, 87), `conventions/state-management.md:69`, `angular.md:107`, `commits.md:28` (Scope-Beispiel ersetzen), `docs/design/konzept-sammelkarten-generator.md` (Abschnitt „Kartengruppe" als überholt kennzeichnen, nicht umschreiben). `docs/archive/` und `docs/design/handoff-organic/` bleiben unberührt (Historie).

AK Phase 2:
- App startet auf der Kartenliste; kein Menüpunkt „Kartengruppen"/„Gruppen" (Desktop-Seitenspalte und Smartphone-Tab-Leiste mit 4 gleichbreiten Tabs).
- Kartenliste: Chips „Alle" + nur Templates mit Karten, Zahlen stimmen mit der Rasterzahl überein; Klick filtert, erneuter Klick auf „Alle" zeigt alles; Suche verändert die Zahlen; Sortierung „Template" gruppiert sichtbar nach Templatename.
- Karteneditor: kein Feld „Kartengruppe"; Karte speichern funktioniert; Raster/Tabelle zeigen kein „Ohne Gruppe"/„Kartengruppe".
- `Grep` nach `card-group|cardGroup|CardGroup|Kartengruppe` in `frontend/src` ohne Treffer; `ng build` ohne Fehler und ohne Warnungen zu unbenutzten Imports.

## Smoke-Checkliste (macht Sascha, zuerst die Wackelstellen)

1. 🟡 Migration auf der **echten** Datenbank-Kopie (nicht nur frisch): FK-/Indexname `fk_cards_card_group_id`/`idx_cards_card_group_id` müssen dort so heißen wie in M008.
2. 🟡 Smartphone-Breite: Tab-Leiste mit 4 Tabs, Chips brechen sauber um bei vielen Templates.
3. Kartenliste: Chips/Sortierung/Suche wie in den AK Phase 2.
4. Karte anlegen, bearbeiten, duplizieren, ins Druckprojekt legen.
5. MCP: neu starten, `get_state` und `find_card` mit `template_id`.

## Summary / Files touched / Commits / Deviations / Follow-ups

(beim Archivieren füllen)
