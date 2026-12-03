# Implement the art direction

Use with a selected recipe when translating it into a layout, CSS, or an image brief. Adapt starting values to the brand and content and check each text and control pair in the actual design.

## Copyable design tokens

Start with one role-based CSS block. Fill the font roles with the chosen fonts or the project's own stack. Set the foreground on accent surfaces explicitly. Component variants should reuse these roles.

```css
:root {
  --canvas: #f5f1e8;
  --surface: #fffdf8;
  --ink: #211e19;
  --muted: #59534b;
  --accent: #943727;
  --on-accent: #ffffff;
  --font-display: system-ui, sans-serif;
  --font-body: system-ui, sans-serif;
  --text-display: clamp(2.25rem, 1.5rem + 3vw, 5rem);
  --text-body: 1rem;
  --gutter: clamp(1rem, 4vw, 4rem);
  --section-space: clamp(2.5rem, 7vw, 7rem);
  --content-max: 80rem;
  --radius: 0.75rem;
}
```

Use the starter as-is for a neutral Product Stage while developing the layout. Here are coherent overrides for other directions. Sample the actual brand and subject once the content is settled.

| Direction | Canvas / surface | Ink / muted | Accent / on accent | Radius and type |
| --- | --- | --- | --- | --- |
| Editorial Index | `#f6f6f2` / `#ffffff` | `#181818` / `#515151` | `#9b2e1b` / `#ffffff` | `0`, sans for display and body |
| Quiet Editorial | `#f8f5ee` / `#ffffff` | `#231e1a` / `#61574e` | `#453669` / `#ffffff` | `1rem`, serif display and sans body |
| Cinematic Frame | `#241719` / `#36262a` | `#fff4ee` / `#d2bfc1` | `#ffd0bc` / `#2b181b` | `0.5rem`, display weight chosen for the crop |
| Utility Layout | `#eef1f4` / `#ffffff` | `#17222f` / `#485462` | `#164b7a` / `#ffffff` | `0.375rem`, practical sans and tabular numerals where useful |

Prefer the existing theme tokens on an established project. Tune line breaks with the real font and longest copy. Increase available width or reorder content before shrinking text below a comfortable reading size.

## Hero layout diagrams

Read each desktop line as one horizontal band. The vertical bar separates zones. Keep mobile and keyboard order meaningful when desktop content overlaps.

| Direction | Desktop | Mobile |
| --- | --- | --- |
| Product Stage | `[Offer + action] \| [Large object]` | Offer and action → object → details |
| Collection Lookbook | `[Campaign copy + worn image] \| [Product + options]` | Campaign → featured item and options → collection |
| Framed Showroom | `[Inset header]` then `[Text on quiet part of room image]` | Header → message and action → room crop → categories |
| Editorial Index | `[Intro + action]` then `[Index] \| [Title] \| [Details]` | Intro → rows with details underneath |
| Quiet Editorial | `[Centered intro + action]` above `[Visual + relevant callout]` | Intro and action → visual → feature details |
| Split Portrait | `[Offer] \| [Subject overlaps seam] \| [Supporting detail]` | Offer and action → subject → supporting detail |
| Typographic Poster | `[Headline zone] \| [Subject] \| [Headline continuation]` with protected action area | Whole headline and action → subject → details |
| Cinematic Frame | `[Text in clear region] \| [Scene focal point]` inside frame | Text in clear region or above portrait crop → details |
| Place Portfolio | `[Intro over open area] \| [Built subject]` above `[Featured project]` | Intro and action → site image → featured project |
| Utility Layout | `[Title + main action]` above `[Filters] \| [Results]` | Title/action → controls → results |

## Image direction briefs

Write a short brief with subject and defining details, view and framing, lighting, background, format, focal point, and copy-safe area. Use provided assets for specific products or places. Keep copy and controls in HTML.

- **Product Stage example.** “One brushed-metal task lamp with a visibly hinged stem, front three-quarter view, soft window light from the left, transparent background, landscape canvas with the entire lamp and a modest margin.” Use a regular studio photo if transparency is unavailable.
- **Place Portfolio example.** “A wide editorial photograph of the supplied project at late afternoon, built volume on the right, low-detail sky and planting on the left, full approach visible. Capture a portrait crop with the entry and canopy intact.” Use separate text and image blocks when the photo has detail everywhere.
- **Quiet Editorial example.** Show the real app state or an original editorial image with a clear silhouette and enough space for adjacent callouts. Base any callout text on actual functionality.

## Mobile crop plans

1. Mark what has to be visible, such as a bicycle's frame, a person's eyes, or a building entrance.
2. Try the same source with a defined focal position if a tighter crop preserves the subject. Use a separate mobile source via `picture` if the composition needs a different crop.
3. For product cutouts, use a fit that shows the full object unless the detail is the point. For full-bleed scenes, reserve a separate text area or a reliable scrim when text contrast varies across crops.
4. If constrained space makes overlays or callouts unreadable, move them into normal flow. Give images dimensions or an aspect ratio to reduce layout shifts. Load the main visible image promptly and defer offscreen media as appropriate.

## Content stress tests

| Test in the preview | Repair to try |
| --- | --- |
| Longest localized title or about twice the sample headline length | Let text wrap and give it more room. Move the asset or change the breakpoint when it collides. |
| Product with twelve variants or long labels | Let controls wrap with consistent sizing. Keep grouping, actual selection, and unavailable states legible. |
| Missing or slow hero image | Keep the heading, action, and reserved media area usable. Use a neutral fallback or an approved alternate layout. |
| Empty, single-item, and dense data sets | Give empty states an applicable action. Let short lists remain compact and maintain alignment on dense comparisons. |
| Increased browser text size | Remove fixed heights and closed-off overflow from content areas. Check that controls and text remain visible and usable. |
