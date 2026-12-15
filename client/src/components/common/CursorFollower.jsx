import { useEffect, useRef } from 'react';

export default function CursorFollower() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!pointerQuery.matches || motionQuery.matches) return undefined;

    const cursor = cursorRef.current;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function moveCursor(event) {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
          cursor.style.opacity = '1';
          frame = 0;
        });
      }
    }

    function hideCursor() {
      cursor.style.opacity = '0';
    }

    function setInteractiveTarget(event) {
      cursor.dataset.interactive = String(Boolean(
        event.target instanceof Element
        && event.target.closest('a, button, select, summary, [role="button"]'),
      ));
    }

    document.documentElement.classList.add('has-custom-cursor');
    window.addEventListener('pointermove', moveCursor);
    window.addEventListener('pointerleave', hideCursor);
    window.addEventListener('pointerenter', moveCursor);
    document.addEventListener('pointerover', setInteractiveTarget);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', moveCursor);
      window.removeEventListener('pointerleave', hideCursor);
      window.removeEventListener('pointerenter', moveCursor);
      document.removeEventListener('pointerover', setInteractiveTarget);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={cursorRef} className="cursor-follower" aria-hidden="true">
      <span className="cursor-follower__ring" />
      <span className="cursor-follower__dot" />
    </div>
  );
}
