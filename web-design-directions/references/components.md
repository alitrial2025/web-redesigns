# Components and interaction

Use these patterns for sections after the hero and for flows that need real states. Build from existing components where available and carry the direction into spacing, typography, alignment, and surfaces.

## Component variants by direction

| Content | Editorial Index or Utility Layout | Product Stage or Place Portfolio | Quiet Editorial or Cinematic Frame |
| --- | --- | --- | --- |
| Features | Ruled rows with label and details in stable columns | Alternate text and relevant detail images with shared alignment | One visual and a concise stack of benefits |
| Testimonials | Short quote rows with name and context | One approved quote next to related real work or a product image | A single readable quotation block with attribution |
| Pricing | Aligned comparison table when features share a schema | Price and choices with the product, then supporting terms | A simple plan list with emphasis on the most relevant decision |
| Portfolio or collection | Clickable title rows and a small preview | One featured example then a varied grid or gallery | One feature at a time with a clear path to all work |

Preserve the semantic structure across variants. Keep tables for actual row-and-column relationships. Use consistent control styles so a section can change composition without becoming a new interface.

## Navigation patterns

- **Small marketing site.** Use a short top-level menu and a clear route to contact or purchase. On mobile use a labeled disclosure when the links no longer fit.
- **Catalog.** Expose categories and search when users arrive with a product in mind. Keep filters by the results and indicate active filters. Preserve the current query and filters when opening an item and returning, when the navigation model supports it.
- **Persistent workspace.** Use a sidebar for distinct, frequently visited areas. Clearly mark the current view and keep the main task in the content region. On mobile use a compact disclosure or a short set of primary links.
- **Long single page.** Use jump links when section navigation helps. Provide a meaningful destination, allow space for any sticky header, and keep a visible focus indicator for keyboard users.

## Form patterns

| Flow | Initial fields and layout | Completion |
| --- | --- | --- |
| Quote request | Ask for contact and enough project details to respond, such as service and location | Confirm receipt only after success and show the next step using a real response expectation if available |
| Booking | Show the service and available date or time before asking for contact if that is how the flow works. Display the time zone where relevant | Confirm the chosen details and provide the booking reference or change path if supported |
| Sign-up | Ask for the minimum details needed to create or join an account. Use persistent labels and appropriate autocomplete | Explain verification or open the next actual screen once the request succeeds |

Keep entered values after recoverable errors, name the problem beside the affected field, and make error or success messages perceivable. Preserve button feedback while a submission is pending and guard against accidental duplicates. On failure, provide a working retry path. For a prototype without a backend, use a working local demo flow with an honest demo outcome.

## Proof patterns

Match evidence to the decision. Place it near the claim or action it supports.

- A service page can show a real project, scope, location if appropriate, and deliverable.
- A product page can show measurements, materials, warranty terms, or a close-up that demonstrates a feature.
- A software page can show an authentic workflow, with sample data labeled when applicable.
- A portfolio can show the project role, approved client attribution, and a concrete outcome when available.

If metrics or endorsements are unavailable, show a real specimen, process, or specification. Keep quotations and performance claims tied to provided or verified material.

## Motion recipes

- **Gallery change.** A short opacity transition around 120–200 ms can connect successive images. Keep labels, focus, and selection states synchronized. Reserve the same aspect ratio across images.
- **Filter or status update.** Keep the triggering control and focus stable. Update the results count and list together. Use an immediate state change or a brief transition that preserves the user's position.
- **Disclosure or menu.** Change visibility and expanded state together. Keep keyboard and close behavior appropriate to the pattern. Avoid delays that block input.

Use `prefers-reduced-motion` to remove decorative transitions and use immediate state changes where movement is unnecessary. Let state boundaries, labels, and visible selection carry meaning on their own.
