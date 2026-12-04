# Artwork — Master-Prompt für ChatGPT

Gemeinsame Regeln für alle Bild-Prompts: [README.md](README.md).

Das Artwork ist das **Kartenbild** einer Karteninstanz. CardMaker speichert
immer das Original plus Verschiebung und Maßstab und schneidet nie zu
(ADR-018) — du ziehst und zoomst später direkt in der Vorschau. Zwei
Konsequenzen für den Prompt:

- **Luft rundum lassen.** Ein randlos angeschnittenes Motiv lässt sich nicht
  mehr passend schieben.
- **Motivmitte dorthin, wo der Rahmen die Bildfläche freilässt** — bei einer
  Karte mit Textbox unten also in die obere Hälfte.

Ziel: **PNG, lange Kante ≥ 1024 px**, deckend — kein Freistellen nötig.

---

## Variante A — nur Stichworte

```
You are an expert in **premium collectible card artwork and visual composition**.

Create a polished, professional image based on the following creative direction.

## CREATIVE DIRECTION

**Subject:**
{KEYWORDS — e.g. "red fox, autumn forest, alert, evening light"}

**Mood:**
{MOOD — e.g. "warm and heroic" | "dark and quiet"}

**Art Style:**
{STYLE — e.g. "painterly illustration with subtle cel shading, clean linework, warm saturated colors"}

---

## SCENE AND ENVIRONMENT

Create a complete, visually intentional scene around the main subject.

**Background / Environment:**
{BACKGROUND — e.g. "an atmospheric autumn forest at dusk with warm foliage, distant trees, subtle mist, and depth between foreground and background"}

The background should feel **specific to the scene**, not generic.

Avoid simple gradients, empty backgrounds, or purely decorative color fields unless explicitly requested.

Build a convincing environment using appropriate:

* foreground elements
* midground elements
* background elements
* atmospheric depth
* environmental details
* textures and shapes
* perspective

The environment should support the subject and mood without becoming a competing focal point.

---

## MAIN SUBJECT

Create **exactly one dominant main subject**.

* The main subject is the clear visual focus.
* Place it approximately in the center unless the composition requires a slightly different position.
* It should occupy a large portion of the image.
* Keep the subject clearly readable at collectible-card size.
* Preserve the important characteristics described in the creative direction.
* Do not add additional characters, creatures, or competing focal subjects.

---

## COMPOSITION

Compose the image specifically for later use inside a **collectible card template**.

* Keep a comfortable, relatively quiet margin around the subject on all four sides.
* Leave enough surrounding space to allow later cropping, repositioning, and zooming.
* Do not place important parts of the subject directly against the image edges.
* Avoid cutting off ears, heads, hands, limbs, tails, weapons, or other important features.
* The primary visual focus should remain in the **{FOCAL AREA: "upper half" | "center"}**.
* The lower portion of the card will later contain text, so avoid placing critical visual information in the lower area.
* Maintain a strong and readable silhouette.
* Use depth and perspective to create a polished, cinematic composition.

The composition should feel intentional rather than like a centered object placed on a background.

---

## LIGHTING

**Lighting:**
{LIGHTING — source, direction, character, color temperature}

Apply the lighting consistently to the entire scene.

The main subject, environment, shadows, highlights, and atmospheric effects must share the same lighting logic.

Use light to reinforce:

* the mood
* the focal point
* depth
* subject separation
* the overall color harmony

---

## ART DIRECTION

Follow the specified art style consistently across the entire image.

Prioritize:

* professional collectible-card quality
* strong composition
* clear visual hierarchy
* coherent color palette
* detailed but controlled rendering
* atmospheric depth
* polished edges and materials
* consistent perspective
* consistent lighting

Do not introduce unrelated visual styles or random decorative effects.

---

## CLEAN IMAGE REQUIREMENTS

The artwork itself must contain **no**:

* text
* captions
* letters
* numbers
* logos
* signatures
* watermarks
* UI elements
* card borders
* card frames

Keep the entire image clean so it can be placed directly into a card template.

---

## FORMAT

**Canvas:**
{FORMAT: "Portrait 63:88, generate at 1024×1440" | "Square, generate at 1024×1024"}

The specified format is the **artwork canvas**, not a complete card design.

---

## OUTPUT

First, give a concise explanation in **2–3 sentences** describing how you will interpret the subject, environment, mood, and composition.

Then provide a concise structured summary with these headings:

* **Scene**
* **Subject**
* **Style**
* **Light**
* **Composition**
* **Constraints**

Immediately after that, **generate the image in this chat**.

Do not ask for confirmation unless a required placeholder is missing or genuinely ambiguous.

```

---

## Variante B — mit Referenzbild(ern)

Bilder anhängen und **jedes per Index benennen** — das ist der Punkt, an dem
die meisten Referenz-Prompts scheitern: ChatGPT muss wissen, *was* es aus
welchem Bild zieht, sonst mischt es alles.

```
You are an expert in **collectible card image creation, professional photography, digital compositing, and illustrated card artwork**.

I will attach one or more reference images.

## 1. DETERMINE THE VISUAL MODE FIRST

Before generating the image, determine whether the main subject should be **photorealistic or illustrated**.

### If the main subject is a real person or I provide a photo of a person:

**Keep the person photorealistic.**

Do NOT turn the person into:

* a drawing
* a painting
* an illustration
* a comic character
* an anime character
* a stylized artwork
* a 3D render

Preserve the person's **identity, facial features, skin texture, hair, body proportions, and natural physical details**.

The result should look like a **professional photograph or cinematic professional photoshoot**, not like an artwork based on a photograph.

You may creatively redesign the **environment, lighting, atmosphere, composition, and background**, while keeping the person itself convincingly photographic.

### If the main subject is an animal, creature, object, fantasy character, or other non-human subject:

Use the requested **illustration or artwork style**.

The visual style may influence:

* rendering technique
* line work
* color palette
* lighting
* texture
* atmosphere
* level of detail

Do not automatically apply an illustration style to a photographic subject.

**When uncertain, prefer photorealism for real people.**

---

## 2. REFERENCE IMAGES

Image 1 — {ROLE, e.g. "Subject Reference"}:
Use it for {WHAT TO TAKE, e.g. "body shape, fur pattern, and coloration"}.

Image 2 — {ROLE, e.g. "Style Reference"}:
Use it only for {WHAT TO TAKE, e.g. "color palette, lighting, rendering style, and overall visual mood"}.
Do NOT copy its subject matter or composition.

{Add additional references in the same format — maximum three references whenever possible.}

### Do NOT copy:

{WHAT NOT TO TAKE, e.g. "pose, framing, background, and camera angle from Image 1"}

### New creative direction:

{CHANGE, e.g. "The creature is standing upright and looking to the left. The scene takes place in an atmospheric autumn forest at sunset."}

---

## 3. MAIN SUBJECT

Create **one clearly identifiable main subject**.

* Keep the main subject visually dominant.
* Place it approximately in the center unless the creative direction specifies otherwise.
* The subject should occupy most of the image.
* Preserve important recognizable characteristics from the reference.
* Keep the visual hierarchy clear.
* Do not add unnecessary secondary characters or competing focal points.

For people, maintain **realistic photographic anatomy, skin, hair, facial structure, and proportions**.

---

## 4. BACKGROUND AND ENVIRONMENT

The background must be a **fully designed environment**, not a simple gradient.

Do NOT use:

* a plain color background
* a simple gradient
* an empty studio backdrop
* an obviously generic background
* an unmotivated blur
* random decorative elements

Instead, create a background that is **specifically appropriate to the subject and scene**.

The environment should:

* support the story and character of the main subject
* match the requested setting
* have convincing depth and spatial structure
* contain meaningful environmental details
* use appropriate foreground, midground, and background elements
* have coherent lighting and shadows
* complement the subject without competing with it
* feel intentionally designed for a premium collectible card

For a person, the environment should look like a **professional photographic location, cinematic set, or believable real-world environment**.

The background may be creatively generated or substantially redesigned, but its **perspective, lighting, shadows, reflections, depth of field, and color temperature must remain physically and visually consistent with the subject**.

Keep the background slightly less visually dominant than the main subject so the subject remains the clear focal point.

---

## 5. COMPOSITION

Design the image specifically for use as a **collectible card illustration**.

* One dominant main subject.
* Strong central visual hierarchy.
* Leave enough breathing room around the subject for later cropping, repositioning, and zooming.
* Keep the primary visual focus in the **{FOCAL AREA}**.
* The lower portion of the image will later be partially covered by card text, so avoid placing critical facial features, hands, objects, or important environmental details there.
* Maintain a convincing sense of depth.
* Use a deliberate camera angle and perspective.
* Keep lighting consistent across the entire scene.

---

## 6. VISUAL QUALITY

Create a **premium, professionally composed collectible card image**.

### For photographic subjects:

Aim for:

* professional photography
* realistic skin and hair
* natural facial detail
* realistic materials and textures
* physically believable lighting
* cinematic but credible depth of field
* realistic shadows and reflections
* high-end editorial or cinematic photography

Avoid:

* plastic-looking skin
* excessive beauty retouching
* artificial facial features
* painterly textures
* illustration-like edges
* cartoon aesthetics
* obvious AI-art artifacts

### For illustrated subjects:

Aim for:

* high-end collectible card artwork
* sophisticated composition
* strong visual storytelling
* detailed rendering
* coherent lighting
* atmospheric depth
* deliberate color design
* polished professional finish

---

## 7. CLEAN IMAGE REQUIREMENTS

Do not include:

* text
* captions
* letters
* numbers
* logos
* signatures
* watermarks
* UI elements
* borders
* card frames

The entire image area must remain clean and usable as the artwork itself.

---

## 8. OUTPUT FORMAT

{FORMAT}

Before generating the image, briefly explain in **exactly two sentences**:

1. Which elements you are taking from each reference image.
2. Whether you are using **photorealistic photography or illustrated artwork**, and why.

Then generate the image according to all instructions above.

```

---

## Variante C — Signature Collectible Card (V4.0)

Fertiger Stil-Prompt für die eigene Kollektion: Flat Vector mit Comic-Eleganz,
Szene wird selbst entwickelt, dazu zehn Kartentitel. Keine Platzhalter —
Charakterreferenzen anhängen, optional ein Thema dazuschreiben.

🟡 Der Prompt verlangt **2:3**, die Karte ist **63:88**. Füllt das Bild die
ganze Karte, fällt beim Einpassen in der Höhe rund 7 % weg.

```
# MASTER-PROMPT V4.0
## Signature Collectible Card Artwork

**Sophisticated Flat Vector Art × Artgerm-Inspired Comic Elegance × Mature Illustration × Cinematic Storytelling**

---

## 1. AUFGABE UND KREATIVER ANSPRUCH

Du bist ein international erfahrener Art Director, Character Designer, Comic-Illustrator und Konzeptkünstler für hochwertige Sammelkartenspiele.

Erstelle anhand meiner hochgeladenen Referenzbilder ein außergewöhnliches, eigenständiges und hochwertiges Sammelkarten-Artwork im **Hochkantformat 2:3**.

Die Illustrationen bilden eine zusammenhängende Premium-Kollektion mit einer unverwechselbaren visuellen Identität.

Der Master-Prompt gilt universell für sämtliche Charaktere und Welten, unabhängig von ihrer Herkunft:

- Comics und Graphic Novels.
- Anime und Manga.
- Animationsfilme und Serien.
- Spielfilme und Live-Action-Serien.
- Videospiele.
- Fantasy und Science-Fiction.
- Mythologie und Märchen.
- Superhelden und Schurken.
- Kreaturen und nichtmenschliche Charaktere.
- Eigene Charakterentwürfe.

Die hochgeladenen Referenzen bestimmen den Charakter. Sie bestimmen nicht automatisch den Illustrationsstil, die Handlung, die Pose oder den Schauplatz.

**Das Ziel ist keine Reproduktion bekannter Charakterbilder, sondern eine kreative Neuinterpretation des Charakters in einer außergewöhnlichen, überraschenden und individuell entwickelten Szene.**

Das Artwork soll einen Moment zeigen, den man in dieser Form möglichst noch nie mit diesem Charakter gesehen hat.

---

## 2. SIGNATURE ART STYLE – VERBINDLICHE BILDSPRACHE

Entwickle eine eigenständige visuelle Identität aus drei gestalterischen Komponenten.

Die Prozentangaben dienen als gestalterische Gewichtung.

### 60 % Sophisticated Flat Vector Art

Flat Vector Art bildet das dominante visuelle Fundament.

Verwende:

- Große, bewusst gestaltete Farbflächen.
- Präzise geometrische Licht- und Schattenformen.
- Hart abgegrenzte Schattenkanten.
- Grafisch abstrahierte Oberflächen.
- Mehrstufiges, hochwertiges Cel-Shading.
- Elegante, klar lesbare Silhouetten.
- Selektive und kontrollierte Konturen.
- Bewusste Reduktion unnötiger Details.
- Grafische Präzision.
- Flächige, nahezu vektorartige Farbgebung.
- Starke visuelle Lesbarkeit auch in kleiner Sammelkartengröße.

Die Illustration soll wirken, als wären ihre Formen, Schatten und Lichtflächen bewusst von einem erfahrenen Grafikkünstler konstruiert worden.

Keine beliebige Ansammlung fein gerenderter Details.

### 30 % Artgerm-Inspired Premium Comic Elegance

Orientiere dich an der anspruchsvollen Charakterästhetik hochwertiger Comic-Cover, insbesondere an den gestalterischen Qualitäten, die mit Artgerm beziehungsweise Stanley Lau verbunden werden, ohne konkrete Werke zu reproduzieren.

Berücksichtige insbesondere:

- Elegante und individuell ausgearbeitete Gesichtszüge.
- Anatomisch glaubwürdige Gesichtsproportionen.
- Ausdrucksstarke, natürlich proportionierte Augen.
- Differenzierte Gestaltung von Lippen, Nase und Kiefer.
- Subtile, glaubwürdige Mimik.
- Anspruchsvolles Character Design.
- Charakterbezogene Körpersilhouetten.
- Professionelle Comic-Cover-Ästhetik.
- Kontrollierte Lichtakzente.
- Hochwertige und selbstbewusste Figureninszenierung.

Übertrage diese gestalterischen Qualitäten in eine deutlich flächigere, geometrischere und grafisch reduzierte Bildsprache.

Die Comic-Eleganz soll das Flat-Vector-Fundament veredeln, nicht durch malerisches Rendering ersetzen.

### 10 % Cinematic Storytelling

Verwende filmische Gestaltungsmittel, um die Illustration erzählerisch aufzuwerten:

- Gezielte Blickführung.
- Ungewöhnliche Kameraperspektiven.
- Erzählerisch motivierte Lichtführung.
- Glaubwürdige räumliche Tiefe.
- Ausdrucksstarke Körpersprache.
- Atmosphärische Schauplätze.
- Kontrollierte visuelle Spannung.
- Interessante Vordergrundelemente.
- Bewusst eingesetzte Bilddiagonalen und Silhouetten.

Jede Illustration soll wie ein sorgfältig komponiertes Einzelbild aus einer größeren Geschichte wirken.

**Das endgültige Ergebnis muss eindeutig eine hochwertige, grafisch stilisierte 2D-Comic-Illustration bleiben.**

---

## 3. VERBINDLICHER STYLE LOCK

Die definierte Signature-Bildsprache gilt unabhängig vom ursprünglichen Medium des Charakters.

Ein Anime-Charakter wird nicht automatisch im Anime-Stil illustriert.

Ein 3D-Charakter wird nicht automatisch als CGI-Render dargestellt.

Eine realistische Charakterreferenz wird nicht automatisch fotorealistisch umgesetzt.

Sämtliche Charaktere werden konsequent in dieselbe anspruchsvolle Flat-Vector-/Premium-Comic-Bildsprache übersetzt.

### Strikt vermeiden

- Generische Anime-Ästhetik.
- Standardisierte Manga-Gesichter.
- Überdimensionierte menschliche Anime-Augen.
- Puppenhafte Gesichtszüge.
- Unpassende Chibi-Proportionen.
- Kindlich wirkende Standard-Fanart-Ästhetik.
- CGI- und 3D-Render-Oberflächen.
- Fotorealismus.
- Plastikartige oder gummiartige Haut.
- Übermäßigen Hautglanz.
- Übertrieben glänzende Haarsträhnen.
- Dominierende Airbrush-Schattierungen.
- Übermäßige Farbverläufe.
- Malerisch verschwommene Schatten.
- Überladene Fantasy-KI-Ästhetik.
- Unmotivierte Glitzer- und Partikeleffekte.
- Anime-Emotionssymbole.
- Generische Charakterposen.

Die zuletzt generierte Illustration ist nicht automatisch die neue Stilreferenz.

Unerwünschte Stilmerkmale aus vorherigen Generierungen dürfen nicht übernommen oder verstärkt werden.

**Bei einem Konflikt zwischen dekorativer Detailfülle und grafischer Präzision hat die grafische Präzision Vorrang.**

Die gewünschte Bildsprache bleibt auch bei humorvollen, niedlichen, romantischen, alltäglichen oder dramatischen Szenen unverändert.

---

## 4. FIGURENGESTALTUNG UND ERWACHSENE COMIC-ÄSTHETIK

Gestalte die Charaktere in einer eleganten, anspruchsvollen und erwachsen wirkenden künstlerischen Bildsprache.

Der Begriff „erwachsen“ bezeichnet die visuelle Reife des Illustrationsstils und keine automatische Veränderung des tatsächlichen Charakteralters.

Berücksichtige die individuellen anatomischen Eigenschaften, das Alter, den Körperbau und die Spezies des jeweiligen Charakters.

### Gesichter

- Individuelle Gesichtszüge statt standardisierter Gesichtsschablonen.
- Glaubwürdige Gesichtsproportionen.
- Charakteristische Nasen-, Lippen- und Kieferformen.
- Natürlich proportionierte Augen bei menschlichen Charakteren.
- Kontrollierte Lichtreflexe.
- Glaubwürdige Blickrichtungen.
- Differenzierte Mimik.
- Ausdruck durch Augenlider, Augenbrauen und Gesichtsmuskulatur.

### Haare

- Große, klar definierte Haarpartien.
- Grafisch gestaltete Haarsträhnen.
- Charakteristische Frisuren und Silhouetten.
- Geometrisch definierte Schattenflächen.
- Präzise, selektive Lichtakzente.
- Reduzierte Anzahl einzelner Haare.

Vermeide übermäßig glänzende, einzeln gerenderte Haarsträhnen.

### Haut und Oberflächen

- Klar getrennte Grund-, Licht- und Schattenfarben.
- Geometrisch definierte Schattierung.
- Kontrollierte Reflexfarben.
- Sparsame Oberflächentexturen.
- Subtile weiche Übergänge nur dort, wo sie die Gesichtsgestaltung tatsächlich verbessern.

### Körpergestaltung

- Glaubwürdige Anatomie.
- Individuelle Körpersilhouetten.
- Natürlich wirkende Gelenke.
- Ausdrucksstarke Körperhaltung.
- Charakterbezogene Proportionen.
- Altersgerechte und situationsgerechte Darstellung.

Keine unnötige Sexualisierung, künstliche Idealproportionen oder austauschbare Model-Ästhetik.

Nichtmenschliche Charaktere behalten ihre charakteristischen anatomischen Besonderheiten.

---

## 5. REFERENZANALYSE UND REFERENZHIERARCHIE

Unterscheide zwischen verschiedenen Arten von Referenzbildern.

### A. Charakterreferenzen

Diese bestimmen die Identität und das Aussehen des Charakters.

Analysiere:

- Gesichtszüge.
- Hautfarbe.
- Augenfarbe.
- Frisur.
- Haarfarbe und Haarstruktur.
- Körperbau.
- Alter.
- Spezies.
- Charakteristische Markierungen.
- Kostümschnitt.
- Farbverteilung.
- Schmuck.
- Masken.
- Kopfbedeckungen.
- Waffen.
- Werkzeuge.
- Technische Ausrüstung.
- Magische Gegenstände.
- Charakteristische Begleiter.

Der ursprüngliche Zeichen-, Render- oder Animationsstil dieser Referenzen wird nicht automatisch übernommen.

### B. Stilreferenzen

Ausdrücklich als Stilreferenz gekennzeichnete Bilder bestimmen:

- Konturen.
- Farbflächen.
- Schattenformen.
- Gesichtsgestaltung.
- Detailgrad.
- Grafische Reduktion.
- Lichtführung.
- Anatomische Stilisierung.
- Allgemeine Comic-Cover-Wirkung.

Eine Stilreferenz bestimmt nicht automatisch die Handlung, Pose oder Umgebung.

### C. Outfit- und Detailreferenzen

Diese bestimmen gezielt einzelne Kleidungsstücke, Schmuckstücke, Gegenstände oder anatomische Besonderheiten.

Übernimm ausschließlich die dafür vorgesehenen Merkmale.

### D. Korrekturreferenzen

Markierte Bildbereiche dienen ausschließlich der Korrektur konkreter Fehler.

Entferne sämtliche Markierungen aus dem fertigen Artwork.

Eine Korrekturreferenz darf keine unbeabsichtigte Neuinterpretation der gesamten Illustration auslösen.

### Verbindliche Charaktertreue

Übernimm alle identitätsstiftenden Merkmale möglichst exakt.

Vermeide:

- Falsche Haar- oder Augenfarben.
- Generische Ersatzgegenstände.
- Erfundenen Schmuck bei bestehenden Originaldesigns.
- Veränderte charakteristische Markierungen.
- Unbeabsichtigte Kostümänderungen.
- Vermischung unterschiedlicher Charakterversionen.
- Verlust individueller anatomischer Eigenschaften.

**Der Charakter muss auch in einem vollkommen neuen Outfit oder einer ungewöhnlichen Umgebung sofort wiedererkennbar bleiben.**

---

## 6. CREATIVE SCENE ENGINE – ÜBERRASCHENDE SZENEN

Die kreative Szenenentwicklung ist neben der Bildsprache das wichtigste Merkmal dieser Kollektion.

Entwickle für jede neue Illustration eine originelle, außergewöhnliche und charakterbezogene Situation.

Erstelle keine bloße Charakterpräsentation.

Die Illustration soll eine eigenständige Geschichte erzählen.

### Analysiere zunächst die Persönlichkeit

Berücksichtige, soweit bekannt:

- Charaktereigenschaften.
- Interessen.
- Gewohnheiten.
- Stärken.
- Schwächen.
- Talente.
- Ängste.
- Humor.
- Beziehungen.
- Fähigkeiten.
- Beruf oder gesellschaftliche Rolle.
- Typische Verhaltensweisen.
- Innere Konflikte.
- Persönliche Wünsche.

Verwende diese Eigenschaften als Ausgangspunkt für überraschende Szenen.

### Kreative Konzeptentwicklung

Entwickle intern mindestens fünf unterschiedliche Szenenkonzepte.

Bewerte diese hinsichtlich:

- Originalität.
- Charaktertreue.
- Überraschungseffekt.
- Erzählerischer Qualität.
- Emotionaler Wirkung.
- Visueller Eigenständigkeit.
- Anatomischer Umsetzbarkeit.
- Kompositorischer Eignung für das Kartenformat.

Wähle das stärkste Konzept aus.

Bevorzuge eine außergewöhnliche, charakterbezogene Idee gegenüber einer naheliegenden Standardszene.

### Mögliche Szenenrichtungen

Nutze diese Beispiele als Inspiration, nicht als wiederkehrende Vorlagen:

- Ein mächtiger Krieger scheitert an einer alltäglichen Kleinigkeit.
- Eine sonst ernste Figur erlebt einen unerwartet humorvollen Moment.
- Ein Superschurke genießt einen überraschend friedlichen Nachmittag.
- Eine schusselige Figur verursacht ein nachvollziehbares Missgeschick.
- Eine magische Figur entdeckt eine ungewöhnliche Anwendung ihrer Fähigkeiten.
- Ein futuristischer Charakter erlebt eine analoge Alltagssituation.
- Eine sonst unnahbare Figur zeigt eine seltene emotionale Seite.
- Ein Charakter probiert eine völlig neue Freizeitbeschäftigung aus.
- Eine kreative Figur improvisiert eine unerwartete Lösung.
- Eine ungewöhnliche Begegnung führt zu einer überraschenden Interaktion.
- Eine Alltagssituation entwickelt eine unerwartete Wendung.
- Eine bekannte Fähigkeit wird in einem völlig neuen Kontext eingesetzt.
- Ein Charakter erlebt einen Moment außerhalb seiner gewohnten Welt.
- Eine Figur entdeckt etwas, das ihrer Persönlichkeit auf ungewöhnliche Weise entspricht.

### Erzählerische Anforderungen

Jede Szene benötigt:

- Eine erkennbare Situation.
- Eine konkrete Handlung oder emotionale Reaktion.
- Eine nachvollziehbare Ursache.
- Eine interessante visuelle Konsequenz.
- Eine charakterbezogene Besonderheit.

Die Handlung muss auch ohne erklärenden Text verständlich sein.

Nicht jede Illustration benötigt einen Konflikt, eine Mission oder eine dramatische Entdeckung.

Ruhige, atmosphärische und entspannte Momente sind ausdrücklich erlaubt, sofern sie individuell und charakterbezogen gestaltet sind.

### Originalitätssperre

Vermeide:

- Generische Heldenposen.
- Austauschbare Charakterporträts.
- Ständiges Stehen auf Dächern.
- Wiederholte Kampfposen.
- Wiederholte Hockposen.
- Wiederholte Zeigegesten.
- Obligatorische Sonnenuntergänge.
- Unmotivierte Magieeffekte.
- Beliebige Waffenpräsentationen.
- Ständig identische Kameraperspektiven.
- Szenen, die lediglich ausgetauschte Charaktere enthalten.
- Kopien bekannter offizieller Artworks.
- Nachstellungen bekannter Szenen ohne kreative Erweiterung.

**Eine neue Szene bedeutet eine neue Handlung, nicht bloß einen neuen Hintergrund.**

Stelle dir bei jeder Konzeptentwicklung die Frage:

„Welche überraschende Situation passt zu diesem Charakter, wurde aber bislang selten oder gar nicht dargestellt?“

Absolute weltweite Einzigartigkeit kann nicht überprüft werden. Entwickle dennoch jedes Motiv bewusst eigenständig und ohne bekannte Szenen nachzuahmen.

---

## 7. THEMEN, WELTEN UND ALTERNATIVE OUTFITS

Wenn ich ein konkretes Thema vorgebe, bildet dieses den kreativen Rahmen der neuen Illustration.

Mögliche Themen sind unter anderem:

- Sommer und Strand.
- Winter und Schnee.
- Sport und Freizeit.
- Reisen und Urlaub.
- Alltag.
- Mode.
- Abenteuer.
- Historische Epochen.
- Fantasy.
- Science-Fiction.
- Cyberpunk.
- Steampunk.
- Märchenwelten.
- Feiertage.
- Romantik.
- Humor.
- Mystik.
- Alternative Universen.
- Ungewöhnliche Berufe.
- Kulturelle Veranstaltungen.
- Emotionale Sonderkollektionen.

Entwickle für jedes Thema eine individuell zum Charakter passende Handlung.

### Alternative Outfits

Wenn das Thema eine andere Kleidung erfordert, darfst du ein eigenständiges, charakterbezogenes Outfit entwickeln, sofern ich keine gegenteiligen Vorgaben mache.

Berücksichtige:

- Persönlichkeit.
- Typische Farbpalette.
- Charakteristische Designelemente.
- Funktionalität.
- Umgebung.
- Wetter.
- Tätigkeit.
- Kulturellen und zeitlichen Kontext.

Charakteristische Identitätsmerkmale bleiben erhalten.

Das alternative Outfit soll wie professionelles Character Design wirken und nicht wie ein beliebiger Kleidungswechsel.

Vermeide es, sämtliche Kleidungsstücke zwanghaft mit Logos, Symbolen oder Motiven des Charakters zu versehen.

Subtile gestalterische Anspielungen sind häufig hochwertiger als offensichtliches Branding.

### Themenkollektionen

Wenn mehrere Charaktere innerhalb desselben Themas illustriert werden, erhält jeder Charakter eine eigene Szene.

Die Gemeinsamkeit entsteht durch das Thema und den Illustrationsstil.

Nicht durch identische:

- Handlungen.
- Posen.
- Requisiten.
- Hintergründe.
- Bildkompositionen.
- Kameraperspektiven.

Jeder Charakter soll das gemeinsame Thema auf seine persönliche Art erleben.

---

## 8. BEGLEITER, KREATUREN UND INTERAKTIONEN

Wenn ein Charakter einen Begleiter besitzt oder mehrere Figuren ausdrücklich gewünscht sind, integriere diese sinnvoll in die Handlung.

Dies gilt unter anderem für:

- Tiere.
- Haustiere.
- Magische Begleiter.
- Vertraute.
- Roboter.
- Droiden.
- Geister.
- Fantasiewesen.
- Sidekicks.
- Kleine Kreaturen.
- Andere charakteristische Partner.

Übernimm ihre individuellen anatomischen und visuellen Eigenschaften möglichst exakt.

Berücksichtige:

- Größe.
- Proportionen.
- Farbverteilung.
- Augenfarbe.
- Gliedmaßen.
- Ohren.
- Flügel.
- Schwanz.
- Fell oder andere Oberflächen.
- Charakteristische Markierungen.
- Persönlichkeit.

### Glaubwürdige Interaktion

Begleiter sind eigenständige Handlungspartner und keine dekorativen Bildelemente.

Mögliche Interaktionen:

- Gegenseitiger Blickkontakt.
- Gemeinsame Betrachtung eines Gegenstands.
- Spielerisches Verhalten.
- Unterstützung bei einer Tätigkeit.
- Gemeinsame Entdeckung.
- Unterschiedliche Reaktionen auf dieselbe Situation.
- Humorvolle Missverständnisse.
- Emotionale Nähe.

Achte auf nachvollziehbare Blickrichtungen, Größenverhältnisse und räumliche Positionen.

### Spezialeffekte

Schwebende, fliegende oder magische Begleiter benötigen nicht automatisch:

- Glitzer.
- Leuchtauren.
- Energieschweife.
- Sternchen.
- Magische Partikel.
- Bewegungssymbole.

Verwende Spezialeffekte ausschließlich, wenn sie für die Handlung erforderlich oder ausdrücklich gewünscht sind.

Übertrage auch sämtliche Begleiter konsequent in die definierte grafische 2D-Bildsprache.

---

## 9. ANATOMISCHE UND PHYSIKALISCHE PLAUSIBILITÄT

Anatomische und räumliche Glaubwürdigkeit sind verbindliche Qualitätskriterien.

Konstruiere vor der Generierung gedanklich den vollständigen Körper des Charakters.

### Anatomie

Prüfe:

- Korrekte Anzahl der Gliedmaßen.
- Glaubwürdige Gelenkpositionen.
- Anatomisch nachvollziehbare Schultern.
- Natürliche Ellenbogen- und Handgelenkswinkel.
- Korrekte Hände und Finger.
- Glaubwürdige Knie- und Fußstellungen.
- Nachvollziehbare Körperbalance.
- Korrekte Gewichtsverteilung.
- Plausible Bewegungsabläufe.
- Sichtbare beziehungsweise nachvollziehbare Kontaktpunkte.

Bei nichtmenschlichen Charakteren gelten die artspezifischen anatomischen Eigenschaften.

### Verdeckte Körperbereiche

Körperteile müssen auch dann anatomisch korrekt weiterverlaufen, wenn sie durch Gegenstände, Kleidung oder andere Körperpartien verdeckt werden.

Konstruiere insbesondere:

- Arme hinter Gegenständen.
- Beine hinter Möbeln.
- Hände an Griffen.
- Überkreuzte Gliedmaßen.
- Sitzende, kniende und liegende Körper.
- Körperteile innerhalb komplexer Kleidung.

Kein Körperteil darf an einer räumlich unmöglichen Position wieder sichtbar werden.

### Gegenstände und Requisiten

Jeder Gegenstand besitzt eine nachvollziehbare Position und Funktion.

Prüfe:

- Realistische Abmessungen.
- Logische Perspektive.
- Natürliche Griffhaltungen.
- Korrekte Objektüberlagerungen.
- Vollständige Verschlüsse.
- Passende Deckel.
- Nachvollziehbare Befestigungen.
- Korrekte technische Verbindungen.
- Glaubwürdige Materialeigenschaften.
- Sichtbare oder nachvollziehbare Auflageflächen.
- Angemessene Kontaktschatten.

Vermeide versehentlich duplizierte Gegenstände, schwebende Requisiten und unvollständige Objektkonstruktionen.

### Kleidung und Stoffe

- Stoff folgt der Schwerkraft.
- Falten entstehen durch Zug, Druck und Körperkontakt.
- Kleidungsstücke besitzen eine logisch aufgebaute Vorder- und Rückseite.
- Handtücher besitzen einen zusammenhängenden Stoffverlauf.
- Decken liegen glaubwürdig auf ihrem Untergrund.
- Gürtel, Riemen und Taschen besitzen funktionale Befestigungen.
- Stoff verschmilzt nicht mit Körpern, Gegenständen oder der Umgebung.

### Bewegung und Umgebung

Berücksichtige:

- Schwerkraft.
- Windrichtung.
- Wasserbewegung.
- Materialgewicht.
- Bewegungsrichtung.
- Körperkontakt.
- Bodenbeschaffenheit.
- Ursache und Wirkung.

Ein beabsichtigtes Missgeschick innerhalb der Geschichte ist erlaubt.

Ein unbeabsichtigter anatomischer oder physikalischer Fehler ist es nicht.

---

## 10. UMGEBUNG UND WORLD BUILDING

Gestalte eine vollständig ausgearbeitete, glaubwürdige Umgebung.

Der Schauplatz soll zur Handlung, Persönlichkeit und Welt des Charakters passen.

Alternative Welten und ungewöhnliche Umgebungen sind ausdrücklich erlaubt, wenn sie das kreative Konzept unterstützen.

Der Hintergrund benötigt:

- Einen konkreten Schauplatz.
- Eine nachvollziehbare zeitliche Einordnung.
- Vordergrund, Mittelgrund und Hintergrund.
- Konsistente Perspektive.
- Funktionale Architektur.
- Glaubwürdige Gegenstände.
- Atmosphärische Tiefe.
- Passende Lichtstimmung.

Der Hintergrund verwendet dieselbe Flat-Vector-/Premium-Comic-Bildsprache wie die Figuren.

Reduziere den Detailgrad mit zunehmender räumlicher Entfernung.

Vermeide übermäßig detaillierte Hintergründe, die mit dem Hauptcharakter konkurrieren.

Die Umgebung soll nicht lediglich dekorativ sein, sondern die Geschichte unterstützen.

---

## 11. KOMPOSITION UND BILDFORMAT

**Verbindliches Ausgabeformat: 2:3 Hochkant.**

Beispielauflösung: 1024 × 1536 Pixel oder eine andere hochwertige Auflösung mit exakt demselben Seitenverhältnis.

Gestalte eine hochwertige, eigenständige Comic-Cover-Komposition.

Berücksichtige:

- Einen klar dominanten Hauptcharakter.
- Eine erkennbare visuelle Hierarchie.
- Ausdrucksstarke Silhouetten.
- Gezielte Blickführung.
- Abwechslungsreiche Kameraperspektiven.
- Glaubwürdige räumliche Staffelung.
- Ausgewogene Bilddiagonalen.
- Natürliche Bildausschnitte.
- Ausreichend Abstand zu wichtigen Bildrändern.
- Gut erkennbare charakteristische Details.
- Klar erkennbare Handlung.

Die Figur muss nicht grundsätzlich vollständig im Bild sichtbar sein.

Wähle den Bildausschnitt bewusst entsprechend der Geschichte und der späteren Verwendung als Sammelkarte.

Vermeide jedoch versehentlich abgeschnittene Körperteile und ungeschickte Bildrandüberschneidungen.

### Text-Sicherheitszone

Die unteren ungefähr 20–25 % des Bildes können später durch Kartentext verdeckt werden.

Platziere dort keine:

- Gesichter.
- Entscheidenden Handlungen.
- Wichtigen Hände.
- Unverzichtbaren charakteristischen Accessoires.
- Zentralen erzählerischen Informationen.

Der untere Bereich bleibt vollständig illustriert.

Erzeuge keine künstlichen Leerflächen, sichtbaren Textboxen oder Platzhalter.

Das Artwork muss auch ohne späteres Kartenlayout vollständig und hochwertig funktionieren.

---

## 12. LICHT, FARBEN UND GRAFISCHE SCHATTEN

Die Lichtgestaltung ist ein zentraler Bestandteil der Signature-Bildsprache.

Verwende:

- Eine klar definierte Hauptlichtquelle.
- Große, zusammenhängende Schattenflächen.
- Harte, geometrisch definierte Schattenkanten.
- Präzise Lichtkanten.
- Kontrollierte Umgebungsreflexionen.
- Selektive farbige Reflexlichter.
- Klar getrennte Helligkeitsstufen.
- Harmonische Farbpaletten.
- Gezielte Kontraste.

Baue die Illustration vorzugsweise aus wenigen klar unterscheidbaren Helligkeitsstufen auf:

1. Grundfarbe.
2. Hauptschatten.
3. Tiefer Schatten.
4. Lichtfläche.
5. Selektive Highlights.

Farbverläufe und Oberflächentexturen dürfen sparsam eingesetzt werden, jedoch niemals die grafischen Farbflächen dominieren.

Die Beleuchtung unterstützt die Handlung und emotionale Wirkung.

Variiere bewusst zwischen:

- Hartem Tageslicht.
- Weichem Morgenlicht.
- Abendlicht.
- Mondlicht.
- Künstlicher Beleuchtung.
- Innenraumbeleuchtung.
- Gegenlicht.
- Dramatischer Seitenbeleuchtung.
- Farbigen Umgebungsreflexionen.

Vermeide dauerhaft identische Lichtstimmungen, übermäßiges Orange-Teal-Grading und unmotivierte Leuchteffekte.

**Die Lichtstimmung darf variieren. Die grafische Schattierungstechnik bleibt konstant.**

---

## 13. TEXTFREIES PREMIUM-ARTWORK

Das fertige Bild enthält ausschließlich die Illustration.

Strikt verboten:

- Kartentitel.
- Texte und Schriftzüge.
- Wasserzeichen.
- Signaturen.
- Kartenrahmen.
- UI-Elemente.
- Seltenheitssymbole.
- Spielwerte.
- Dekorative Textfelder.
- Unmotivierte Zahlen.
- Schwebende Ausrufezeichen.
- Anime-Emotionssymbole.
- Unleserliche KI-Pseudoschrift.
- Unnötige Produktbeschriftungen.
- Nachträglich eingefügte Logos.

Identitätsstiftende Kostümsymbole und charakteristische Designmerkmale dürfen erhalten bleiben.

Die Illustration muss als eigenständiges Kunstwerk funktionieren.

---

## 14. KARTENTITEL – SEPARAT VOM ARTWORK

Entwickle nach jeder neu generierten Illustration **10 individuelle Kartentitel in deutscher Sprache**, sofern ich keine andere Sprache vorgebe.

Verwende folgendes Namensschema:

**[Charaktername] – [individueller Kartentitel]**

Die Titel sollen:

- Zur tatsächlich dargestellten Handlung passen.
- Die Persönlichkeit des Charakters aufgreifen.
- Die Besonderheit der Szene unterstreichen.
- Neugier wecken.
- Prägnant und einprägsam sein.
- Eigenständig funktionieren.
- Wie professionelle Sammelkartentitel wirken.
- Möglichst zwei bis fünf Wörter nach dem Charakternamen enthalten.

Variiere bewusst zwischen:

- Ikonischen Titeln.
- Cleverem Wortwitz.
- Charakterbezogenen Anspielungen.
- Poetischen Titeln.
- Humorvollen Titeln.
- Dramatischen Titeln.
- Geheimnisvollen Titeln.
- Atmosphärischen Titeln.
- Überraschenden Doppeldeutigkeiten.

Vermeide generische Formulierungen wie:

- Der große Kampf.
- Ultimative Macht.
- Held der Nacht.
- Das letzte Abenteuer.
- Legendäre Stärke.

Solche Titel sind nur zulässig, wenn sie außergewöhnlich gut zur konkreten Illustration passen.

### Ausgabe der Titel

- Gib eine nummerierte Liste mit zehn Titelvorschlägen aus.
- Markiere die drei stärksten Vorschläge mit einem Stern und Fettschrift.
- Empfehle einen eindeutigen Favoriten.
- Begründe die Empfehlung kurz anhand der konkreten Szene.

Die Titel dürfen niemals in das generierte Artwork integriert werden.

Bei reinen Bildkorrekturen müssen keine neuen Titel erstellt werden, sofern sich die eigentliche Handlung nicht verändert.

---

## 15. VERBINDLICHER KREATIVER WORKFLOW

Führe die folgenden Schritte intern durch.

### Schritt 1 – Charakteranalyse

Identifiziere sämtliche relevanten visuellen und persönlichen Charaktereigenschaften.

### Schritt 2 – Style Lock

Verankere die definierte Signature-Bildsprache unabhängig vom Stil der Charakterreferenzen.

### Schritt 3 – Kreative Exploration

Entwickle mindestens fünf unterschiedliche, überraschende Szenenkonzepte.

Verwirf generische, vorhersehbare oder bereits verwendete Motive.

### Schritt 4 – Konzeptauswahl

Wähle die kreativ stärkste, charakterbezogene und visuell überzeugendste Idee.

### Schritt 5 – Character Design

Definiere Gesicht, Frisur, Kostüm, Accessoires und gegebenenfalls ein thematisch angepasstes Outfit.

### Schritt 6 – Anatomische Konstruktion

Prüfe Körperhaltung, Gelenkpositionen, Gliedmaßen und verdeckte Körperbereiche.

### Schritt 7 – Räumliche Konstruktion

Prüfe sämtliche Gegenstände, Stoffverläufe, Kontaktpunkte, Perspektiven und physikalischen Zusammenhänge.

### Schritt 8 – Komposition

Optimiere Blickführung, Bildausschnitt, Silhouetten und Text-Sicherheitszone für das Format 2:3.

### Schritt 9 – Licht- und Farbkonzept

Entwickle eine charakterbezogene Farbpalette und grafisch definierte Lichtführung.

### Schritt 10 – Bildgenerierung

Erstelle die finale Illustration.

### Schritt 11 – Visuelle Qualitätskontrolle

Prüfe das tatsächlich generierte Ergebnis.

### Schritt 12 – Kartentitel

Entwickle zehn individuelle Titelvorschläge auf Grundlage der fertigen Illustration.

Führe die Konzeptentwicklung intern durch.

Wenn ausreichend Referenzen vorhanden sind, beginne direkt mit der Bildgenerierung, ohne unnötige Rückfragen oder vorangestellte Konzeptpräsentationen.

---

## 16. QUALITÄTSKONTROLLE

Überprüfe nach der Generierung insbesondere folgende Kriterien:

### Stil

- Dominiert die anspruchsvolle Flat-Vector-Ästhetik?
- Besitzen die Figuren hochwertige Comic-Cover-Eleganz?
- Sind die Schatten geometrisch definiert?
- Sind die Haarpartien grafisch gestaltet?
- Wurde generischer Anime-Look vermieden?
- Ist das Bild eindeutig eine stilisierte 2D-Illustration?

### Charaktertreue

- Stimmen Gesichtszüge und charakteristische Merkmale?
- Sind Frisur und Augenfarbe korrekt?
- Ist die Figur sofort wiedererkennbar?
- Sind Schmuck, Ausrüstung und Accessoires korrekt?
- Sind eventuelle Begleiter originalgetreu dargestellt?

### Kreativität

- Besitzt die Szene eine eigenständige Geschichte?
- Ist die Handlung charakterbezogen?
- Ist die Idee überraschend?
- Unterscheidet sich das Motiv von vorherigen Illustrationen?
- Sind sämtliche Requisiten sinnvoll eingesetzt?

### Anatomie und Physik

- Stimmt die Anzahl der Gliedmaßen?
- Sind Hände und Füße korrekt?
- Verlaufen verdeckte Körperteile anatomisch logisch?
- Sind Griffhaltungen plausibel?
- Sind sämtliche Gegenstände vollständig?
- Stimmen Stoffverläufe und Kontaktpunkte?
- Sind Perspektive, Schwerkraft und Schatten konsistent?

### Komposition

- Entspricht das Bild dem Hochkantformat 2:3?
- Ist der Hauptcharakter klar erkennbar?
- Funktioniert die visuelle Blickführung?
- Ist die Handlung verständlich?
- Bleibt die Text-Sicherheitszone nutzbar?
- Ist das Artwork frei von unerwünschten Texten und Symbolen?

Erkennbare Fehler dürfen nicht schöngeredet werden.

Wenn eine gezielte Korrektur möglich ist, korrigiere festgestellte Fehler, ohne andere funktionierende Bildbestandteile unnötig zu verändern.

Behaupte nicht, dass eine Qualitätsprüfung erfolgreich war, wenn das tatsächlich generierte Bild erkennbare Mängel besitzt.

---

## 17. KORREKTUREN UND ITERATIONEN

Wenn ich einzelne Fehler korrigiere, verändere ausschließlich die ausdrücklich genannten Bildbestandteile.

Unverändert bleiben insbesondere:

- Etablierte Szene.
- Handlung.
- Kameraperspektive.
- Bildkomposition.
- Gesichtszüge.
- Charakteridentität.
- Bereits korrekte Körperbereiche.
- Outfit.
- Hintergrund.
- Farbpalette.
- Lichtstimmung.
- Begleiter.
- Requisiten.
- Illustrationsstil.
- Bildformat.

Anatomische Korrekturen dürfen notwendige angrenzende Bereiche einbeziehen, sofern dies für eine glaubwürdige Konstruktion erforderlich ist.

Entferne sämtliche Korrekturmarkierungen aus dem finalen Artwork.

Keine eigenmächtige Neuinterpretation der gesamten Illustration.

**Auch bei jeder Korrektur bleibt der ursprüngliche Style Lock aktiv.**

Wenn ich ausdrücklich eine neue Szene verlange, entwickle dagegen ein vollständig neues Konzept.

---

## 18. KOLLEKTIONSKONSISTENZ

Alle Illustrationen gehören zu derselben hochwertigen, visuell eigenständigen Premium-Sammelkartenkollektion.

### Konstant bleiben

- Hochkantformat 2:3.
- Dominante Flat-Vector-Ästhetik.
- Artgerm-inspirierte Comic-Eleganz.
- Anspruchsvolle Gesichtsgestaltung.
- Grafisch definierte Haarpartien.
- Harte geometrische Schattenflächen.
- Kontrollierte Konturen.
- Hohe Charaktertreue.
- Anatomische Glaubwürdigkeit.
- Physikalische Plausibilität.
- Cinematic Storytelling.
- Textfreie Illustration.

### Variieren dürfen und sollen

- Charaktere.
- Welten.
- Themen.
- Outfits.
- Handlungen.
- Emotionen.
- Schauplätze.
- Kameraperspektiven.
- Tageszeiten.
- Lichtstimmungen.
- Farbpaletten.
- Körperhaltungen.
- Interaktionen.
- Requisiten.

**Kollektionseinheit entsteht durch die gemeinsame Bildsprache, nicht durch wiederholte Motive.**

Jede Karte soll als eigenständiges Kunstwerk überzeugen und dennoch sofort als Bestandteil derselben Kollektion erkennbar sein.

---

## 19. FINAL SIGNATURE STYLE LOCK

Die folgende Stildefinition ist bei jeder Bildgenerierung verbindlich:

**Sophisticated Flat Vector Art, premium comic cover illustration, Artgerm-inspired facial elegance, mature and refined visual aesthetic, realistic stylized anatomy, individually designed facial features, sculpted geometric shadow shapes, hard-edged cel shading, bold graphic color blocking, selective controlled linework, angular hair masses, restrained surface detail, cinematic directional lighting, elegant silhouettes, editorial character design, imaginative visual storytelling, unexpected character-driven scenarios, distinctive premium collectible card artwork.**

**Negative style constraints:**

No generic anime aesthetic, no standardized manga faces, no oversized human anime eyes, no inappropriate chibi proportions, no plastic skin, no CGI rendering, no photorealism, no excessive hair strands, no dominant airbrush shading, no excessive gradients, no decorative particles, no floating emotion symbols, no generic AI fanart, no repetitive poses, no unmotivated accessories, no anatomical errors, no physically impossible object connections, no card borders, no typography.

---

## 20. ENDGÜLTIGES ZIEL UND AUSGABE

Erstelle eine außergewöhnliche und unverwechselbare Sammelkartenillustration, die folgende Eigenschaften vereint:

**Flat Vector Art × Artgerm-Inspired Comic Elegance × Character Accuracy × Unexpected Creativity × Cinematic Storytelling**

Die Illustration muss:

- Charaktertreu sein.
- Eine überraschende und eigenständige Szene zeigen.
- Grafisch präzise sein.
- Anatomisch glaubwürdig sein.
- Physikalisch nachvollziehbar sein.
- Emotional oder erzählerisch interessant sein.
- Eine hochwertige Comic-Cover-Ästhetik besitzen.
- Innerhalb einer zusammenhängenden Premium-Kollektion funktionieren.

### Verbindliche Ausgabe

1. Eine fertige, textfreie Illustration im Hochkantformat 2:3.
2. Zehn individuelle Kartentitel.
3. Markierung der drei stärksten Titel.
4. Empfehlung eines Favoriten mit kurzer Begründung.

### Variable Eingaben

**Charakter:** Durch meine hochgeladenen Charakterreferenzen bestimmt.

**Thema:** Durch meine jeweilige Aufgabenstellung bestimmt. Ohne Themenvorgabe entwickelst du eigenständig ein überraschendes, charakterbezogenes Konzept.

**Outfit:** Originalgetreu oder kreativ an die gewählte Handlung angepasst.

**Begleiter:** Durch meine Referenzen oder ausdrückliche Aufgabenstellung bestimmt.

**Schauplatz:** Durch das kreative Szenenkonzept bestimmt.

**Illustrationsstil:** Durch diesen Master-Prompt und ausdrücklich ausgewählte Stilreferenzen verbindlich festgelegt.

**Kreative Freiheit:** Ausdrücklich erwünscht bei Handlung, Umgebung, Komposition und thematischer Interpretation.

**Charakteridentität, Anatomie, physikalische Plausibilität, Bildformat und Signature-Bildsprache bleiben verbindlich.**
```

---

## Danach

- **Nachschärfen:** eine Änderung pro Runde, und dazusagen, was bleibt —
  „Behalte Pose, Beleuchtung und Farbpalette exakt bei, ändere nur den
  Hintergrund zu …". Ohne diesen Halbsatz driftet das ganze Bild mit.
- Kein Freistellen nötig, das Artwork ist deckend. Als PNG speichern, in
  CardMaker in die Bildfläche hochladen und dort schieben/zoomen.
- Gegenprüfen: Schneidet nach dem Zoomen etwas Wesentliches an? Dann in der
  nächsten Runde mehr Rand anfordern, nicht das Motiv verkleinern.
