// The Product Photo Prompt Formula — entry point. Running this file writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = "FORMULA: \"[Product + material + color + detail] centered on [background], [camera angle], [lens/aperture], [lighting setup], [style], [one prop or none], true color, tack-sharp label, shadow, no hands, text, watermark, distortion, or messy reflections.\"\nDefaults: seamless warm-ivory background; 45° hero angle, slightly above eye level; 85mm, f/8; large softbox camera-left, white fill card right, rim light behind; premium minimal e-commerce; 1:1 crop.\nEXAMPLE: \"Matte-black glass perfume bottle, gold cap, on seamless warm-ivory background, 45° hero angle above eye level, 85mm f/8, large softbox left, fill card right, rim light behind, premium minimal e-commerce, no props, true color, tack-sharp label, shadow, no hands, text, watermark, distortion, or messy reflections.\"";

// Gate: entry.txt must be 1-780 characters and under 120 words; fail loudly instead of shipping invalid text.
const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 780 || words >= 120) throw new Error(`entry is ${entry.length} chars / ${words} words, gate allows 1-780 chars and under 120 words`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
