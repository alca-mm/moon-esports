/** Two teams carry an emoji in front of their name; at headline size it would drown the letters. */
export function startsWithSymbol(name: string): boolean {
  return /^\p{Extended_Pictographic}/u.test(name);
}
