"use client";

import { useEffect, useRef } from "react";

const ownKeys = "input, [role=slider], [role=tab], [role=radio], [aria-pressed]";

type StepKeys = { forward: () => void; back: () => void; toggle: () => void };

function keyAction(event: KeyboardEvent, frame: Element, keys: StepKeys | undefined) {
  if (event.key === " ") {
    return event.target === frame ? keys?.toggle : undefined;
  }
  const inside = event.target instanceof Element && event.target.closest(ownKeys);
  return inside ? undefined : { ArrowRight: keys?.forward, ArrowLeft: keys?.back }[event.key];
}

export function useStepKeys<E extends HTMLElement>(keys: StepKeys | undefined) {
  const frame = useRef<E>(null);
  const latest = useRef(keys);
  useEffect(() => {
    latest.current = keys;
  });
  useEffect(() => {
    const element = frame.current;
    if (!element) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      const run = keyAction(event, element, latest.current);
      if (run) {
        event.preventDefault();
        run();
      }
    };
    element.addEventListener("keydown", onKeyDown);
    return () => element.removeEventListener("keydown", onKeyDown);
  }, []);
  return frame;
}
