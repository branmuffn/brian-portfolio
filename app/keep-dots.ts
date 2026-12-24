// "A · B" lines: the dot stays with the word before it, so a line that wraps never starts with a stray dot.
export const keepDots = (s: string) => s.replaceAll(" ·", "\u00a0·");
