// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes one short pitch to /output/entry.txt. Deterministic: no network,
// no randomness, no timestamps. The pitch is a fixed string.
//
// Protein math (conservative, believable): 250 g self-raising flour ~24 g
// + 250 g Greek yoghurt ~25 g + 180 g low-fat mozzarella ~40 g
// + 150 g chicken breast ~46 g + 1 egg ~6 g = ~141 g; the pitch claims 135 g.
// Build weight: 250 + 250 + 100 sauce + 180 + 150 + 50 egg = 980 g, ~1 kg.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "One kilo. 135 grams of protein. One pan, one home oven, 25 minutes. " +
  "The dough is two ingredients \u2014 250 g self-raising flour, 250 g Greek yoghurt \u2014 " +
  "pressed thin and baked at 220 \u00b0C until the crust blisters. " +
  "Then 100 g of tomato sauce, 180 g of low-fat mozzarella melting into strings, " +
  "150 g of chicken breast grilled until the edges char, and a single egg cracked over the top. " +
  "Eight slices, about 17 g of protein each, and every ingredient comes from the supermarket. " +
  "It looks like a cheat meal, smells like a cheat meal, eats like a cheat meal \u2014 " +
  "and your food log will swear it isn't one.";

// The gate is 1-600 characters; refuse to write an out-of-gate pitch
// rather than submit an invalid entry.
if (PITCH.length < 1 || PITCH.length > 600) {
  throw new Error(`pitch is ${PITCH.length} chars, outside the 1-600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
