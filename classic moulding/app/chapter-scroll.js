'use client';

import { useLayoutEffect, useRef } from 'react';

export default function ChapterScroll({ hero, library, projects }) {
  const storyRef = useRef(null);

  useLayoutEffect(() => {
    if (
      typeof ResizeObserver !== 'function' ||
      !CSS.supports('animation-range', 'cover 100dvh cover calc(100dvh + 300px)')
    ) {
      return;
    }

    const story = storyRef.current;
    const heroSection = story.querySelector('.hero');
    const librarySection = story.querySelector('#collection');

    function updateHeights() {
      story.style.setProperty('--hero-height', heroSection.getBoundingClientRect().height + 'px');
      story.style.setProperty('--library-height', librarySection.getBoundingClientRect().height + 'px');
    }

    updateHeights();
    story.dataset.scrollReady = 'true';
    updateHeights();

    const observer = new ResizeObserver(updateHeights);
    observer.observe(heroSection);
    observer.observe(librarySection);

    // The turn track changes the document offsets after the initial fragment jump.
    const initialTarget = document.getElementById(window.location.hash.slice(1));
    const realignFragment = requestAnimationFrame(() => {
      if (getComputedStyle(heroSection).position === 'sticky') {
        initialTarget?.scrollIntoView({ behavior: 'instant' });
      }
    });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(realignFragment);
      delete story.dataset.scrollReady;
    };
  }, []);

  return (
    <div className="scroll-story" ref={storyRef}>
      {hero}
      <div className="chapter-book">
        {library}
        <div className="project-turn-track" id="projects" tabIndex={-1}>
          <div className="project-turn-stage">{projects}</div>
        </div>
      </div>
    </div>
  );
}
