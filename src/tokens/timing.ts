export const timing = {
  press: 120,
  move: 280,
  travel: 700,
  stagger: 40,
  dwell: 800,
  start: 250,
} as const;

export const maxStagger = 6;

export const ease = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;
