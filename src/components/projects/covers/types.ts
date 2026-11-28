export type CoverProps = {
  /** True while the card is centered or hovered: covers may come alive. */
  active: boolean;
  /**
   * Rendered as the big cover at the top of a project page (~1100px wide)
   * instead of a carousel card (~560px): request sharper assets.
   */
  hero?: boolean;
};

/**
 * `sizes` for an image that spans `fraction` of the cover's width, so
 * next/image picks a sharp-enough source for cards and for the page hero.
 */
export function coverSizes(fraction: number, hero = false) {
  const px = (width: number) => `${Math.round(width * fraction)}px`;
  const vw = (width: number) => `${Math.round(width * fraction)}vw`;
  return hero
    ? `(min-width: 1152px) ${px(1100)}, ${vw(92)}`
    : `(min-width: 768px) ${px(640)}, ${vw(80)}`;
}
