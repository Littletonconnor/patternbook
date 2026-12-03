import type { Transition } from "motion/react";

import { ease, maxStagger, timing } from "@/tokens/timing";

const cutNow: Transition = { duration: 0 };

export function slide(cut: boolean): Transition {
  return cut ? cutNow : { duration: timing.move / 1000, ease: [...ease.out] };
}

export function stagger(cut: boolean, index: number): Transition {
  if (cut) {
    return cutNow;
  }
  return { ...slide(false), delay: (Math.min(index, maxStagger) * timing.stagger) / 1000 };
}
