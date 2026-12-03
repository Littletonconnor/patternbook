"use client";

import { useEffect, useRef } from "react";

const ownKeys = "input, [role=slider], [aria-pressed]";

type StepKeys = { forward: () => void; back: () => void };

export function useStepKeys<E extends HTMLElement>(keys: StepKeys | undefined) {
  const frame = useRef<E>(null);
  const latest = useRef(keys);
  useEffect(() => {
    latest.current = keys;
  });
  useEffect(() => {
    const element = frame.current;
    const onKeyDown = (event: KeyboardEvent) => {
      const current = latest.current;
      const inside = event.target instanceof Element && event.target.closest(ownKeys);
      const run = { ArrowRight: current?.forward, ArrowLeft: current?.back }[event.key];
      if (inside || !run) {
        return;
      }
      event.preventDefault();
      run();
    };
    element?.addEventListener("keydown", onKeyDown);
    return () => element?.removeEventListener("keydown", onKeyDown);
  }, []);
  return frame;
}
