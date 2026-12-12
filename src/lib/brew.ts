// Brew-ratio maths shared by the server-rendered defaults and the live calculator.
import { brewCalc } from '../data/site';

// Water (ml) = coffee (g) × ratio. 20 g at 1:16 = 320 ml.
export const waterMl = (grams: number, ratio: number): number => Math.round(grams * ratio);

// Illustrative pour-over time for a ratio, from site.ts. Falls back to the default ratio's time.
export const brewTimeFor = (ratio: number): string =>
  brewCalc.brewTime[ratio] ?? brewCalc.brewTime[brewCalc.defaultRatio];
