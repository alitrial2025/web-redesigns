# Scroll-led stories

**References 13 and 14.** In the first frame, a hiker and the near ridge sit in front of oversized type, with the distant valley behind it. In the second, the lower edge of the landscape leads into a dark chapter with a centered title. The stills show the composition and two points in the sequence. Timing and animation settings below are implementation starting points.

## Use when the page tells a story

This is a motion treatment for Cinematic Frame, Place Portfolio, or a similarly image-led direction. Use it when the transition connects an opening scene to useful content such as a route, project, or editorial chapter. Keep catalog browsing, checkout, and task-heavy interfaces easy to move through.

| Scroll moment | Composition | Motion |
| --- | --- | --- |
| Opening | Landscape behind the live headline, with a matching foreground cutout if available. Keep navigation and a chapter link above the artwork. | Show the initial state immediately. Give users a working link to the next chapter. |
| Hero leaves the viewport | Let the dark edge of the image meet the background of the next chapter. | If the scene benefits from parallax, use a small offset on one background layer during exit. Keep the foreground and headline registered to each other. |
| Chapter enters | Place its heading and useful content in normal reading order on a solid surface. | Optionally reveal one decorative figure with a short transform and fade. Keep text and controls visible. |

## Build the static composition first

- Use a stage with a background photo, a live heading in the middle layer, and a transparent foreground on top. Source or produce the cutout from the same photograph, or match the camera, lighting, and scale. Keep the layers aligned to the same crop. When the main text becomes hard to read, reduce overlap or move it into the clear part of the shot.
- Put a gradient at the bottom of the image only if it helps join the next chapter. Match the chapter surface to the last color of the gradient. Place the chapter directly after the hero with enough spacing for the title to sit comfortably. Leave the document in normal flow.
- Use a static crop on small screens if the layers drift or crowd the title. Keep a version with readable text and a working chapter link before adding animation. Reserve the image area, prioritize the opening asset, and defer below-the-fold visuals as appropriate.

## Choose the motion by purpose

- **Trigger on entry.** Use an Intersection Observer for a single visual reveal. It plays once when the element enters the viewport and does not track scroll position.
- **Scrub with scroll.** Tie one decorative image layer to progress when the amount of motion should follow the position of the scene. Prefer progressive enhancement within the existing stack. Avoid scroll interception. Keep any optional pinning short and justified by a sequence with multiple distinct states.
- **Reduced motion and fallback.** Use the finished static layout when reduced motion is active or enhancement is unavailable. Preserve jump links, keyboard focus, and every piece of content.

### One-time reveal starter

Add `data-scene-reveal` to a decorative figure or artwork in the following chapter. Run the script after the markup is available. The element starts with normal styling, including when JavaScript is unavailable.

```js
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      if (!motionPreference.matches && typeof entry.target.animate === 'function') {
        entry.target.animate(
          [{ opacity: 0.75, transform: 'translateY(12px)' },
           { opacity: 1, transform: 'translateY(0)' }],
          { duration: 260, easing: 'ease-out' },
        );
      }

      currentObserver.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });

  for (const visual of document.querySelectorAll('[data-scene-reveal]')) {
    observer.observe(visual);
  }
}
```

### Optional scroll-linked background starter

Use `.story-stage` for the normally scrolling hero and `.story-stage__backdrop` for its overflowing background inside a clipped media region. Keep the headline and foreground out of the moving layer. The extra image area from the small scale increase covers the translation at exit. Adapt the crop to the actual photo.

```css
@supports (animation-timeline: view()) and (view-timeline-name: --story-stage) and (animation-range: exit 0% exit 100%) {
  @media (prefers-reduced-motion: no-preference) {
    .story-stage {
      view-timeline-name: --story-stage;
      view-timeline-axis: block;
    }

    .story-stage__backdrop {
      animation: story-backdrop auto linear both;
      animation-timeline: --story-stage;
      animation-range: exit 0% exit 100%;
    }

    @keyframes story-backdrop {
      from { transform: scale(1.08); }
      to { transform: translateY(3%) scale(1.08); }
    }
  }
}
```

Named timelines and exit ranges follow the [CSS Scroll-driven Animations specification](https://www.w3.org/TR/scroll-animations-1/#view-timelines).

## Review the scroll

Scroll down and back up on desktop and mobile. Follow the chapter link, load the page at its chapter anchor, and test keyboard traversal. Verify that the foreground stays aligned, there is no empty strip at the image edge, and the transition moves promptly into the next section. Repeat with reduced motion and with animation unavailable. Keep the simpler treatment if the motion makes reading harder or the layout unstable.
