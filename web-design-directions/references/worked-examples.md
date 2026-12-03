# Worked examples for smaller models

Read one example close to the brief. The proposed values illustrate the decision process. Use the project's actual content, assets, actions, and technical constraints.

## Builder service page

**Brief.** A residential builder wants visitors to explore finished work and request a quote. Assets are a front three-quarter house render with a clean edge and two approved project photos. The quote form exists. There are no verified performance metrics.

**Six decisions**

1. **Direction and assets.** Product Stage, centered building variation from reference 10. Borrow Editorial Index project rows so visitors can scan the two examples by location and scope.
2. **Page order.** Desktop uses a full-width headline band, the building in the center, and one introduction beside a “Request a quote” link. Continue with finished projects, service scope and process, then the quote form. Mobile order is headline, brief offer, action, building, and the project index.
3. **Type.** Use one sans family. Start with a `clamp(2.5rem, 1.25rem + 5vw, 6rem)` headline, compact leading, and 1rem body. Let the actual offer break into two lines before it touches the render.
4. **Color.** Limestone canvas `#f5f1e8`, project surface `#fffdf8`, ink `#211e19`, muted `#59534b`, and an action surface `#943727` with white text. Reuse these roles below the hero.
5. **Shape and spacing.** Use a shared maximum width of 80rem with 1rem mobile gutters. Ground the building with its own landscaping and use thin rules on the project index. Keep the main action clear of the image. On mobile, remove headline overlap.
6. **Interaction.** The action links to the quote form. Project titles lead to their actual details when available. The form reports validation, submission, and success states.

**Build sequence.** Create the headings, links, form, and project list in mobile reading order. Place the three desktop hero zones in Grid, reserve the image box, and adjust the roof overlap only if the headline remains readable. Add space before the project index. Check long copy, a narrow viewport, navigation to the form, and a failed request.

**Weak draft → correction.** A hero with three statistic tiles and a gallery of identical cards makes claims the brief cannot support and hides the actual projects. Replace the tiles with available project details. Use two aligned rows with one supporting photo each. Keep the quote link in the first text block and repeat it only after the scope or process section.

## Tool lending dashboard

**Brief.** Staff need to find tools that are due or overdue and record a return. Data includes item, borrower, due date, and status. A return action is already available.

**Six decisions**

1. **Direction and assets.** Utility Layout. Borrow Editorial Index rules and column alignment. Real loan records provide the focal content.
2. **Page order.** Desktop starts with “Active loans,” search and status filters, then results. Mobile starts with the title, search, status filters, and items showing the next due action.
3. **Type.** Use the product's sans stack. Give the title a visible size jump and align dates consistently with tabular numerals where supported.
4. **Color.** Pale canvas `#eef1f4`, white surface, ink `#17222f`, muted `#485462`, and blue `#164b7a` with white text on the primary action. Communicate overdue status in words in addition to color.
5. **Shape and spacing.** Align item names, borrowers, dates, and statuses in a table on desktop. At narrow widths, permit a labeled scroll region for the table when comparison needs all columns. Keep search and filters outside that region.
6. **Interaction.** Search and filter update results and count together. “Record return” belongs to each eligible row. While pending, prevent duplicate submissions for that row. If the return fails, preserve the row and offer a retry.

**Build sequence.** Hook up search, status filters, and the existing return action. Preserve stable row identifiers and keep focus meaningful when a returned item leaves the filtered results. Preview empty, filtered, and populated views with keyboard input and narrow screens.

**Weak draft → correction.** A decorative hero pushes overdue items below the opening and a generic “Manage” control obscures the next step. Give the first screen to search and due items, label the row action “Record return,” and keep status visible alongside the due date.

## Prompt for a small model

Supply `SKILL.md`, the selected recipe, and the brief with asset paths. Add one section from another reference only when the task requires it. Example prompt:

> Use this direction and the actual supplied content. Write the six design decisions in six short lines. Build the opening and the next decision-making section, then complete the page. At narrow widths follow the stated reading order. Check the longest headline, the primary action, and one empty or unavailable state that applies. Fix concrete problems and summarize the design choices you used.
