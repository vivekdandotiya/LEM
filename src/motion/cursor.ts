export type TitaniumCursorState = 'default' | 'hover' | 'click' | 'hidden';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label[for], [data-cursor="link"], [data-cursor="view"], [data-cursor="drag"], .spotlight-card';

const NATIVE_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [data-cursor="none"], [data-cursor="text"]';

export function initTitaniumCursor(
  cursorEl: HTMLElement,
  innerEl: HTMLElement
): () => void {
  if (typeof window === 'undefined') return () => {};

  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!finePointerQuery.matches) {
    return () => {};
  }

  let rafId = 0;
  let targetX = -100;
  let targetY = -100;
  let isVisible = false;
  let isHovering = false;
  let isClicking = false;
  let isNativeCursor = false;
  let dirty = false;
  let clickTimer: ReturnType<typeof setTimeout> | null = null;

  const root = document.documentElement;
  root.classList.add('titanium-cursor-active');

  const syncStateAttr = () => {
    if (!isVisible || isNativeCursor) {
      cursorEl.dataset.state = 'hidden';
    } else if (isClicking) {
      cursorEl.dataset.state = 'click';
    } else if (isHovering) {
      cursorEl.dataset.state = 'hover';
    } else {
      cursorEl.dataset.state = 'default';
    }
  };

  const renderFrame = () => {
    rafId = 0;
    if (!dirty) return;
    dirty = false;
    cursorEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
  };

  const scheduleRender = () => {
    dirty = true;
    if (!rafId) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  const evaluateTarget = (target: EventTarget | null) => {
    if (!(target instanceof Element)) {
      isHovering = false;
      isNativeCursor = false;
      syncStateAttr();
      return;
    }

    if (target.closest(NATIVE_INPUT_SELECTOR)) {
      isNativeCursor = true;
      isHovering = false;
      syncStateAttr();
      return;
    }

    isNativeCursor = false;
    isHovering = Boolean(target.closest(INTERACTIVE_SELECTOR));
    syncStateAttr();
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') {
      disableForTouch();
      return;
    }
    targetX = e.clientX;
    targetY = e.clientY;
    if (!isVisible) {
      isVisible = true;
    }
    evaluateTarget(e.target);
    scheduleRender();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    if (clickTimer) clearTimeout(clickTimer);
    isClicking = true;
    syncStateAttr();
    // Ensure crisp 150ms tactile snap even on fast taps
    clickTimer = setTimeout(() => {
      isClicking = false;
      syncStateAttr();
    }, 150);
  };

  const onPointerUp = () => {
    if (clickTimer) clearTimeout(clickTimer);
    isClicking = false;
    syncStateAttr();
  };

  const onDocumentLeave = () => {
    isVisible = false;
    isHovering = false;
    isClicking = false;
    syncStateAttr();
  };

  const onWindowBlur = () => {
    onDocumentLeave();
  };

  const disableForTouch = () => {
    isVisible = false;
    root.classList.remove('titanium-cursor-active');
    syncStateAttr();
  };

  const onMediaChange = (e: MediaQueryListEvent) => {
    if (!e.matches) {
      disableForTouch();
    } else {
      root.classList.add('titanium-cursor-active');
    }
  };

  // Trigger subtle metallic reflection sweep on inner SVG when entering hover
  const onPointerOver = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const prevHover = isHovering;
    evaluateTarget(e.target);
    if (!prevHover && isHovering) {
      innerEl.classList.remove('te-sheen-active');
      // Reflow once only on state edge transition (never per frame)
      void innerEl.offsetWidth;
      innerEl.classList.add('te-sheen-active');
    }
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerover', onPointerOver, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  document.addEventListener('mouseleave', onDocumentLeave);
  window.addEventListener('blur', onWindowBlur);
  window.addEventListener('touchstart', disableForTouch, { passive: true, once: true });
  finePointerQuery.addEventListener('change', onMediaChange);

  syncStateAttr();

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    if (clickTimer) clearTimeout(clickTimer);
    root.classList.remove('titanium-cursor-active');
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerover', onPointerOver);
    window.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointerup', onPointerUp);
    document.removeEventListener('mouseleave', onDocumentLeave);
    window.removeEventListener('blur', onWindowBlur);
    window.removeEventListener('touchstart', disableForTouch);
    finePointerQuery.removeEventListener('change', onMediaChange);
  };
}
