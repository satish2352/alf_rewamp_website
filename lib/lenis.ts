import type Lenis from "lenis";

/**
 * Single shared handle on the smooth-scroll instance. Overlays (the mobile
 * menu, dialogs) need to freeze the page behind them — Lenis drives its own
 * rAF loop, so `overflow: hidden` on the body is not enough to stop it.
 */
let instance: Lenis | null = null;

export function setLenis(next: Lenis | null) {
  instance = next;
}

export function lockScroll() {
  instance?.stop();
}

export function unlockScroll() {
  instance?.start();
}
