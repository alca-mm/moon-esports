/** Where the moon stands on screen. x and y are fractions of the viewport, r a fraction of its shorter side. */
export interface MoonPlace {
  x: number;
  y: number;
  r: number;
}

export interface MoonStation extends MoonPlace {
  /** 0 = new moon, 0.25 = first quarter, 0.5 = full moon, 1 = new moon again. */
  phase: number;
  /** Colour of the moonlight, hex. Default: neutral regolith. */
  tint?: string;
  /** Total solar eclipse, 0 to 1: dark disc with a corona. Use with phase 0. */
  eclipse?: number;
  /** Total lunar eclipse, 0 to 1: copper disc. Use with phase 0.5. */
  umbra?: number;
  /** 0 to 1, default 1. Lower it where text runs over the disc. */
  opacity?: number;
  /** Replaces the values above below 768px. */
  mobile?: Partial<MoonPlace & { opacity: number }>;
}

/**
 * Marks a section as a stop of the moon. While scrolling, Sky blends between the
 * stations on the page; on a route change the moon travels to the next one.
 *   <section {...moonStation({ phase: 0.25, x: 0.75, y: 0.45, r: 0.38 })}>
 */
export function moonStation(station: MoonStation) {
  return { 'data-moon': JSON.stringify(station) };
}

/** While this element is hovered or contains the focus, these values override the current station. */
export function moonOnHover(override: Partial<MoonStation>) {
  return { 'data-moon-hover': JSON.stringify(override) };
}
