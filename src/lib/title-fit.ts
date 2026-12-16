// Fits the song title so its longest word never breaks or gets cut off.
// Character widths (in em) come from the title font, Archivo Black.
// Unknown characters (accents, symbols) count as wide, so the estimate errs small.

const CHARS = " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
const WIDTHS = [0.333, 0.333, 0.5, 0.66, 0.667, 1.0, 0.889, 0.278, 0.389, 0.389, 0.556, 0.66, 0.333, 0.333, 0.333, 0.278, 0.667, 0.667, 0.667, 0.667, 0.667, 0.667, 0.667, 0.667, 0.667, 0.667, 0.333, 0.333, 0.66, 0.66, 0.66, 0.611, 0.74, 0.778, 0.778, 0.778, 0.778, 0.722, 0.667, 0.833, 0.833, 0.389, 0.667, 0.833, 0.667, 0.944, 0.833, 0.833, 0.722, 0.833, 0.778, 0.722, 0.722, 0.833, 0.778, 1.0, 0.778, 0.778, 0.722, 0.389, 0.278, 0.389, 0.66, 0.5, 0.333, 0.667, 0.667, 0.667, 0.667, 0.667, 0.389, 0.667, 0.667, 0.333, 0.333, 0.667, 0.333, 1.0, 0.667, 0.667, 0.667, 0.667, 0.444, 0.611, 0.444, 0.667, 0.611, 0.944, 0.667, 0.611, 0.556, 0.389, 0.278, 0.389, 0.66];
const WIDTH = new Map([...CHARS].map((c, i) => [c, WIDTHS[i]]));
const UNKNOWN = 0.9;

/** Width of the title's widest word, in em, plus a little breathing room. */
export function longestWordEm(title: string): number {
  const words = title.split(/\s+/).filter(Boolean);
  let max = 0;
  for (const word of words) {
    let w = 0;
    for (const ch of word) w += WIDTH.get(ch) ?? WIDTH.get(ch.normalize('NFD')[0]) ?? UNKNOWN;
    max = Math.max(max, w);
  }
  return +(max * 1.04 + 0.05).toFixed(3);
}
