import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';

/** Where something floats, as shares of the free space: 0,0 is top left and 1,1 is bottom right. */
export interface FloatingSpot {
  x: number;
  y: number;
}

/** A finger never holds perfectly still. Less than this is a tap, not a move. */
const TAP_SLOP = 6;
const KEY_STEP = 0.08;
const KEYS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

const within = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Lets an element be dragged, or moved with the arrow keys, inside its parent. Shares of the free
 * space keep it on screen by themselves when the window turns or changes size.
 */
export function useMovable(initial: FloatingSpot, onSettle: (spot: FloatingSpot) => void) {
  const [spot, setSpot] = useState(initial);
  const [isMoving, setIsMoving] = useState(false);
  const letGo = useRef<(() => void) | null>(null);
  const latest = useRef(spot);
  const swallowClick = useRef(false);
  useEffect(() => () => letGo.current?.(), []);

  const moveTo = (next: FloatingSpot) => {
    latest.current = { x: within(next.x), y: within(next.y) };
    setSpot(latest.current);
  };

  const style: CSSProperties = {
    position: 'absolute',
    left: `${spot.x * 100}%`,
    top: `${spot.y * 100}%`,
    translate: `${-spot.x * 100}% ${-spot.y * 100}%`,
  };

  /** Spread on the part that is held. `data-movable` marks the element that travels. */
  const handle = {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      swallowClick.current = false;
      const body = event.currentTarget.closest<HTMLElement>('[data-movable]');
      const field = body?.parentElement;
      if (!body || !field || event.button !== 0) return;
      letGo.current?.();

      const { pointerId, clientX, clientY } = event;
      const from = latest.current;
      const freeX = Math.max(1, field.clientWidth - body.offsetWidth);
      const freeY = Math.max(1, field.clientHeight - body.offsetHeight);
      let moved = false;

      const follow = (e: globalThis.PointerEvent) => {
        if (e.pointerId !== pointerId) return;
        const [dx, dy] = [e.clientX - clientX, e.clientY - clientY];
        if (!moved && Math.hypot(dx, dy) < TAP_SLOP) return;
        moved = true;
        swallowClick.current = true;
        setIsMoving(true);
        moveTo({ x: from.x + dx / freeX, y: from.y + dy / freeY });
      };
      const settle = (e: globalThis.PointerEvent) => {
        if (e.pointerId !== pointerId) return;
        letGo.current?.();
        setIsMoving(false);
        if (moved) onSettle(latest.current);
        // The click that ends a drag comes right after this. Any later one is meant.
        setTimeout(() => { swallowClick.current = false; }, 0);
      };
      // Without this a quick flick counts as a scroll, and the browser drops the next tap to stop it.
      const claim = (e: TouchEvent) => {
        if (moved && e.cancelable) e.preventDefault();
      };
      // Heard on the window, because a quick hand leaves the element behind before it can follow.
      window.addEventListener('pointermove', follow);
      window.addEventListener('pointerup', settle);
      window.addEventListener('pointercancel', settle);
      window.addEventListener('touchmove', claim, { passive: false });
      letGo.current = () => {
        window.removeEventListener('pointermove', follow);
        window.removeEventListener('pointerup', settle);
        window.removeEventListener('pointercancel', settle);
        window.removeEventListener('touchmove', claim);
        letGo.current = null;
      };
    },
    onClickCapture(event: MouseEvent<HTMLElement>) {
      if (!swallowClick.current) return;
      swallowClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    onKeyDown(event: KeyboardEvent<HTMLElement>) {
      const step = KEYS[event.key];
      if (!step) return;
      event.preventDefault();
      moveTo({ x: latest.current.x + step[0] * KEY_STEP, y: latest.current.y + step[1] * KEY_STEP });
      onSettle(latest.current);
    },
  };

  return { spot, isMoving, style, handle };
}
