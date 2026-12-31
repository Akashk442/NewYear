export const TURNS = [
  "roses",
  "fireworks",
  "hearts",
  "stars",
  "butterflies",
  "moon",
  "constellation",
  "petals",
];

export function turnKind(turns) {
  return TURNS[turns % TURNS.length];
}
