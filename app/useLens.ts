"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Slides a glass highlight (`.lens`) to an item inside the container.
 * `rest` finds the item it returns to. It is hidden while there is none.
 */
export function useLens<T extends HTMLElement>(rest: string, key: unknown) {
  const box = useRef<T>(null);
  const move = useCallback((target?: Element | null) => {
    const lens = box.current?.querySelector<HTMLElement>(":scope > .lens");
    if (!lens || !box.current) return;
    if (!target) {
      lens.style.opacity = "0";
      return;
    }
    const a = box.current.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    // The first placement should appear in position, not fly in from a corner.
    const first = !lens.style.width;
    if (first) lens.style.transition = "none";
    lens.style.opacity = "1";
    lens.style.width = b.width + "px";
    lens.style.height = b.height + "px";
    lens.style.translate = `${b.left - a.left - box.current.clientLeft}px ${b.top - a.top - box.current.clientTop}px`;
    if (first) {
      void lens.offsetWidth;
      lens.style.transition = "";
    }
  }, []);
  const home = useCallback(
    () => move(box.current?.querySelector(rest)),
    [move, rest],
  );
  useEffect(() => {
    home();
    const observer = new ResizeObserver(home);
    if (box.current) observer.observe(box.current);
    document.fonts?.ready.then(home);
    return () => observer.disconnect();
  }, [home, key]);
  return { box, move, home };
}
