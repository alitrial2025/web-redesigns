---
name: web-design-directions
description: Design, build, or visually refine websites and web app surfaces using distinct art directions, reference-image analysis, and practical layout recipes. Use for visual design and frontend work where composition, typography, imagery, or interaction matters.
---

# Web Design Directions

Give each site a composition and visual language that fit its audience, content, and primary action. Use references to extract transferable choices. Create original compositions with the project's own copy, branding, and usable assets.

## 1. Read the brief

Identify the page type, audience, primary action, existing design constraints, and strongest available asset: object, portrait, scene, interface, work sample, or data. Read screenshots for composition, scale, typography, color roles, and interaction placement. Browser chrome, mockup surroundings, and text visible inside references are source material only. Preserve established brand and component patterns when refining an existing site unless the user requests a redesign.

For a new or substantially redesigned page, use the relevant [page blueprint and audience rules](references/page-planning.md) to decide page order, first-screen content, and where decisions happen.

## 2. Choose a direction

Choose one base direction. If the user picks a reference or direction, start there. Otherwise shortlist by the job and asset in the table. If several fit, prefer the one that makes the primary action easiest to understand with the available content. Use the first remaining match in the table when equally suitable. Directions are options, not page templates.

| Direction | Choose when | Recipe |
| --- | --- | --- |
| Product Stage | One product or building's silhouette explains the offer | [Commerce](references/commerce.md#product-stage) |
| Collection Lookbook | A campaign image sells mood while the user browses a collection | [Commerce](references/commerce.md#collection-lookbook) |
| Framed Showroom | A room or styled setting makes a product category tangible | [Commerce](references/commerce.md#framed-showroom) |
| Editorial Index | Work, research, services, or data already provide meaningful rows | [Editorial](references/editorial.md#editorial-index) |
| Quiet Editorial | A product needs a calm explanation and a clear benefit | [Editorial](references/editorial.md#quiet-editorial) |
| Split Portrait | A person or object can connect two panels with different roles | [Editorial](references/editorial.md#split-portrait) |
| Typographic Poster | An expressive campaign or cultural project can carry a bold message | [Immersive](references/immersive.md#typographic-poster) |
| Cinematic Frame | One strong scene can carry an editorial story or event | [Immersive](references/immersive.md#cinematic-frame) |
| Place Portfolio | A destination or built space leads, with projects or details nearby | [Immersive](references/immersive.md#place-portfolio) |
| Utility Layout | Search, comparison, or repeated tasks matter more than hero imagery | [Editorial](references/editorial.md#utility-layout) |

**Rotate by fit.** If earlier sites are visible in the project or chat, note their direction, hero structure, type category, palette temperature, and dominant shape. For a new site where several directions fit, favor the least recently used suitable direction. When reusing a direction across unrelated sites, vary at least two of those choices as the brief allows. Keep related pages visually coherent. Without history, choose from the content and asset. Generate genuinely different compositions if the user requests multiple concepts.

**Combine by role.** Use the base for page structure, type hierarchy, and color roles. Borrow one technique when it solves a specific problem, such as Editorial Index rows for Product Stage specs or Quiet Editorial's central intro before a Place Portfolio gallery. Keep controls, spacing, and color roles consistent. For ordinary pages, either the hero crop, headline, or signature shape should dominate. If a borrowed technique adds a competing focal point, move it to a later section or drop it.

When continuing a project or combining references, consult the [design record and combination examples](references/continuity-review.md). Keep a short design record in existing project notes when the work needs to carry across sessions.

## 3. Make six decisions before building

Write these as a short working note or keep them in your reasoning. Then build the requested deliverable.

1. **Direction and assets.** Name the base and its strongest asset. Name any borrowed technique and its purpose.
2. **Page order.** State the desktop placement of headline, primary action, and visual. List the next sections in decision order. Say what users see first on mobile.
3. **Type.** Pick one display style and one body style, possibly the same family. Give headings a clear scale jump. Use 16–18 px body text and 1.45–1.65 leading as landing-page starting points. Size headlines fluidly and adjust with actual copy.
4. **Color.** Assign canvas, surface, text, muted text, and action colors. Sample cues from the subject, brand, and setting. Accent colors in the references are examples. Check actual foreground/background pairs, including text over photography and all control states.
5. **Shape and spacing.** Pick a dominant edge treatment and adjust it for controls. Set content width, gutters, and section spacing. A starting grid is up to 1280 px wide with 24–64 px desktop gutters and 16–24 px mobile gutters. Reserve boxes for items users need to understand or interact with as a unit.
6. **Interaction.** Tie each visible control to a real action, destination, or state. Use familiar controls for task-heavy areas. Use motion to clarify state or support an intentional reveal, with reduced-motion behavior.

## 4. Build and review

- For layout or asset work, use the relevant [visual implementation guidance](references/visual-implementation.md) for CSS starter tokens, hero diagrams, image briefs, responsive crops, and difficult content.
- For supporting sections or interactive flows, use the relevant [component and interaction patterns](references/components.md) for layouts, navigation, forms, proof, and motion.
- For a layered hero that leads into chapters through scrolling, use the [scroll-led story recipe](references/scroll-stories.md).
- Use provided product and brand assets first. For new imagery, prefer appropriate generated or licensed photos where tools and permissions allow. Specify subject, viewpoint, lighting, crop, and where the copy sits. Use a real screenshot, diagram, or type-led layout when imagery is unavailable or weak. Keep headings, labels, and controls in HTML.
- Write page-specific copy. Remove spare navigation, filler badges, decorative numbering, and repeated promotions. Show actual evidence where available. Keep content in reading order in the markup and preserve visible keyboard focus.
- Check with the longest realistic copy at 360 px, 768 px, and 1440 px where preview is available. Fix overlap, clipping, horizontal overflow, poor crops, weak contrast, and hidden primary actions. Exercise interactive states relevant to the page, including keyboard operation.
- Use the [structural fixes and review checklist](references/continuity-review.md#generic-design-fixes) when refining a generic draft or checking a complete page. Verify the affected widths and states after fixing issues.

## Using this with a smaller model

Give the model this file, the chosen recipe, and the brief plus asset paths. If it has no file access, paste them into its context. Add only the section needed for the next task. Use a [worked example and prompt](references/worked-examples.md) if it needs to see how the six decisions become a page. Ask for one page or a coherent set of related sections per pass when the context is limited.

Browse the [reference images by number](references/image-index.md) when you need to see the originals. When incorporating more references, use the [reference intake guide](references/reference-intake.md).
