export type TitaniumCursorState = 'default' | 'hover' | 'click' | 'hidden';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label[for], input[type="range"], [data-cursor="link"], [data-cursor="view"], [data-cursor="drag"], .spotlight-card';

const NATIVE_INPUT_SELECTOR =
  'input:not([type="range"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"], [data-cursor="none"], [data-cursor="text"]';

export function initTitaniumCursor(
  cursorEl: HTMLElement,
  innerEl: HTMLElement
): () => void {
  if (typeof window === 'undefined') return () => {};

  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!finePointerQuery.matches) {
    return () => {};
  }

  let targetX = -100;
  let targetY = -100;
  let isVisible = false;
  let isHovering = false;
  let isClicking = false;
  let isNativeCursor = false;
  let lastTarget: EventTarget | null = null;
  let lastState: TitaniumCursorState = 'hidden';
  let clickTimer: ReturnType<typeof setTimeout> | null = null;

  const root = document.documentElement;
  root.classList.add('titanium-cursor-active');

  const syncStateAttr = () => {
    const nextState: TitaniumCursorState =
      !isVisible || isNativeCursor
        ? 'hidden'
        : isClicking
          ? 'click'
          : isHovering
            ? 'hover'
            : 'default';

    if (nextState !== lastState) {
      lastState = nextState;
      cursorEl.dataset.state = nextState;
    }
  };

  const evaluateTarget = (target: EventTarget | null) => {
    if (target === lastTarget) return;
    lastTarget = target;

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

  const applyPosition = (x: number, y: number) => {
    targetX = x;
    targetY = y;
    cursorEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') {
      disableForTouch();
      return;
    }
    applyPosition(e.clientX, e.clientY);
    if (!isVisible) {
      isVisible = true;
      syncStateAttr();
    }
    evaluateTarget(e.target);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    applyPosition(e.clientX, e.clientY);
    if (clickTimer) clearTimeout(clickTimer);
    isClicking = true;
    syncStateAttr();
    clickTimer = setTimeout(() => {
      isClicking = false;
      syncStateAttr();
    }, 120);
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
    lastTarget = null;
    syncStateAttr();
  };

  const onWindowBlur = () => {
    onDocumentLeave();
  };

  const disableForTouch = () => {
    isVisible = false;
    lastTarget = null;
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

  const onPointerOver = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const prevHover = isHovering;
    evaluateTarget(e.target);
    if (!prevHover && isHovering) {
      innerEl.classList.remove('te-sheen-active');
      innerEl.classList.add('te-sheen-active');
    }
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerover', onPointerOver, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });
  document.addEventListener('mouseleave', onDocumentLeave, { passive: true });
  window.addEventListener('blur', onWindowBlur, { passive: true });

  if (typeof finePointerQuery.addEventListener === 'function') {
    finePointerQuery.addEventListener('change', onMediaChange);
  } else {
    finePointerQuery.addListener(onMediaChange);
  }

  return () => {
    if (clickTimer) clearTimeout(clickTimer);
    root.classList.remove('titanium-cursor-active');
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerover', onPointerOver);
    window.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    document.removeEventListener('mouseleave', onDocumentLeave);
    window.removeEventListener('blur', onWindowBlur);

    if (typeof finePointerQuery.removeEventListener === 'function') {
      finePointerQuery.removeEventListener('change', onMediaChange);
    } else {
      finePointerQuery.removeListener(onMediaChange);
    }
  };
}
