"use client";

import { useEffect, type DependencyList, type RefObject } from "react";
import { gsap, MOTION_OK } from "./gsap";

type Setup = (scope: HTMLElement, context: { reducedMotion: boolean }) => void | (() => void);

// Runs GSAP code for one section and undoes all of it (tweens, ScrollTriggers, Draggables) on unmount.
// `setup` runs once with reducedMotion false when motion is fine, or true when the visitor prefers less;
// use the flag to skip decorative motion but keep things people do themselves (dragging, clicking).
export function useGsap(scope: RefObject<HTMLElement | null>, setup: Setup, deps: DependencyList = []) {
  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);
    mm.add({ motion: MOTION_OK, reduce: "(prefers-reduced-motion: reduce)" }, (ctx) =>
      setup(el, { reducedMotion: !ctx.conditions?.motion })
    );
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
